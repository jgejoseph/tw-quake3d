"""Direct profile handles, actual CDP touch events, drawer, presets, and screenshots."""
import os
import math
from pathlib import Path
from playwright.sync_api import sync_playwright
from check_browser import watch, verify

BASE = os.environ.get("BASE_URL", "http://localhost:8080").rstrip("/")
OUT = Path(os.environ.get("DRAG_SCREENSHOTS", "/tmp/quake-drag-evidence"))
OUT.mkdir(exist_ok=True, parents=True)

def center(loc):
    b=loc.bounding_box()
    assert b is not None
    return b["x"]+b["width"]/2,b["y"]+b["height"]/2

def drag(page, start, end, phone):
    x,y=start
    x2,y2=end
    if phone:
        sess=page.context.new_cdp_session(page)
        sess.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":x,"y":y}]})
        for i in range(1,7):
            sess.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":x+(x2-x)*i/6,"y":y+(y2-y)*i/6}]})
            page.wait_for_timeout(35)
        sess.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]})
        sess.detach()
    else:
        page.mouse.move(x,y)
        page.mouse.down()
        page.mouse.move(x2,y2,steps=8)
        page.mouse.up()
    page.wait_for_timeout(200)

def run(browser, width, height):
    phone=width<=768
    name="mobile" if phone else "desktop"
    page=browser.new_page(viewport={"width":width,"height":height},has_touch=phone,is_mobile=phone,device_scale_factor=1)
    errors=[]
    watch(page,errors)
    page.goto(BASE+"/drain-ocean.html")
    get=lambda:page.evaluate("__DRAIN_OCEAN__.getState()")
    page.wait_for_function("window.__DRAIN_OCEAN__?.isReady()",timeout=120000)
    handles=page.locator(".profile-handle")
    page.wait_for_function("document.querySelectorAll('.profile-handle').length === 2")
    page.wait_for_timeout(350)
    assert handles.count()==2 and page.locator(".profile-drag-label").is_visible()
    assert page.locator("#profileCard").is_visible()
    assert not page.locator("#btnDrawProfile").count()
    initial=get()
    assert initial["profileEndpoints"] and initial["profileKm"]>=5
    if phone:
        panel=page.locator("#panel").bounding_box()
        card=page.locator("#profileCard").bounding_box()
        assert panel["height"]<=height*0.32, panel
        assert card["height"]<=height*0.28+2, card
        for h in handles.all():
            bx=h.bounding_box()
            assert bx["width"]>=44 and bx["height"]>=44
            cx,cy=center(h)
            assert card["y"]+card["height"]<cy<panel["y"],(cx,cy,card,panel)
            assert 22<=cx<=width-22
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    page.screenshot(path=str(OUT/f"drag-{name}-initial.png"))
    label=page.locator(".profile-drag-label")
    for expected in (True,False):
        label.tap() if phone else label.click()
        assert get()["profileCollapsed"]==expected
    # Drag each endpoint and the line itself: endpoint changes while camera stays fixed.
    def cam(state): return (state["cameraPosition"],state["cameraTarget"])
    for idx,key in enumerate(["a","b"]):
        before=get(); x,y=center(handles.nth(idx))
        drag(page,(x,y),(x+(-12 if idx else 12),y+20),phone)
        after=get()
        assert after["profileEndpoints"][key]!=before["profileEndpoints"][key],(key,before,after)
        assert after["profileEndpoints"]["b" if key=="a" else "a"]==before["profileEndpoints"]["b" if key=="a" else "a"]
        assert cam(after)==cam(before),(cam(before),cam(after))
    before=get()
    a,b=center(handles.nth(0)),center(handles.nth(1))
    # Choose away from the midpoint label and endpoint hit boxes when possible.
    hit=page.locator(".profile-line-hit")
    probes=[]
    for f in (.30,.70,.20,.80,.40,.60):
        x=a[0]+(b[0]-a[0])*f;y=a[1]+(b[1]-a[1])*f
        cls=page.evaluate("([x,y])=>document.elementFromPoint(x,y)?.className",[x,y])
        if isinstance(cls,str) and "profile-line-hit" in cls: probes.append((x,y))
    assert probes, (a,b,hit.bounding_box())
    x,y=probes[0]
    for expected in (True,False):
        page.touchscreen.tap(x,y) if phone else page.mouse.click(x,y)
        assert get()["profileCollapsed"]==expected
    drag(page,(x,y),(x,y-24),phone)
    after=get()
    assert all(after["profileEndpoints"][k]!=before["profileEndpoints"][k] for k in ("a","b"))
    assert cam(after)==cam(before)
    if phone: page.screenshot(path=str(OUT/"drag-mobile-after.png"))
    # Test normal orbit outside overlay, avoiding controls and profile.
    panel=page.locator("#panel").bounding_box()
    card=page.locator("#profileCard").bounding_box()
    if phone: pt=(width-50,(panel["y"]+card["y"]+card["height"])/2)
    else: pt=(width/2,height-90)
    assert page.evaluate("([x,y])=>document.elementFromPoint(x,y)?.tagName",[pt[0],pt[1]])=="CANVAS",pt
    before=get()
    drag(page,pt,(pt[0]-35,pt[1]-15),phone)
    after=get()
    assert cam(after)!=cam(before),"off-line orbit did not change"
    # Reset view for layout and hiding/preset tests.
    page.evaluate("__DRAIN_OCEAN__.setView('overview')")
    if phone:
        # Actual drawer gesture, not just click.
        toggle=page.locator("#mobilePanelToggle")
        p=center(toggle)
        drag(page,p,(p[0],p[1]-120),True)
        assert page.locator("#panel").evaluate("(e)=>e.classList.contains('expanded')")
        page.screenshot(path=str(OUT/"drag-mobile-drawer.png"))
    for preset in ["north","central","south"]:
        if phone and not page.locator("#panel").evaluate("(e)=>e.classList.contains('expanded')"):
            page.click("#mobilePanelToggle")
        page.click(f'[data-profile-preset="{preset}"]')
        assert get()["profileKm"]>=5 and page.locator("#profileDragOverlay").is_visible()
    if phone and not page.locator("#panel").evaluate("(e)=>e.classList.contains('expanded')"):page.click("#mobilePanelToggle")
    page.click("#btnHideProfile")
    assert not page.locator("#profileDragOverlay").is_visible() and not page.locator("#profileCard").is_visible()
    if phone and not page.locator("#panel").evaluate("(e)=>e.classList.contains('expanded')"):page.click("#mobilePanelToggle")
    page.click('[data-profile-preset="central"]')
    assert page.locator("#profileDragOverlay").is_visible()
    if phone and page.locator("#panel").evaluate("(e)=>e.classList.contains('expanded')"):page.click("#mobilePanelToggle")
    page.click("#btnCloseProfile")
    assert page.locator("#profileCard").evaluate("(e)=>e.classList.contains('profile-collapsed')")
    page.click("#btnCloseProfile")
    assert not page.locator("#profileCard").evaluate("(e)=>e.classList.contains('profile-collapsed')")
    verify(errors)
    print(name,"default, endpoints, line, orbit, presets, hide/restore, drawer, collapse PASS",flush=True)
    page.close()

if __name__=="__main__":
    with sync_playwright() as p:
        for w,h in [(1440,900),(390,844)]:
            b=p.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),args=["--enable-unsafe-swiftshader","--use-gl=angle","--use-angle=swiftshader","--no-sandbox","--disable-dev-shm-usage","--no-zygote"])
            try:run(b,w,h)
            finally:b.close()
