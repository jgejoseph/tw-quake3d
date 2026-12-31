"""Mobile touch target audit for drain-ocean; use Chromium with CDP touch."""
import json
import math
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
from check_browser import watch, verify

BASE=os.environ.get("BASE_URL","http://localhost:8080").rstrip("/")
OUT=Path(os.environ.get("TOUCH_EVIDENCE","/tmp/quake-touch"))
OUT.mkdir(parents=True,exist_ok=True)
LABEL="拖曳兩端換剖面 · 點我開合圖表"
MEASURE="""() => [...document.querySelectorAll('button,input[type=range],input[type=checkbox],summary,a[href],label[for]')]
  .filter(e=>e.getClientRects().length && getComputedStyle(e).visibility!=='hidden')
  .map(e=>{
    const b=e.getBoundingClientRect();
    return {id:e.id||e.dataset.view||e.dataset.depth||e.dataset.profilePreset||e.className||e.tagName,
      text:(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,70),
      width:Number(b.width.toFixed(2)),height:Number(b.height.toFixed(2)),offsetWidth:e.offsetWidth,offsetHeight:e.offsetHeight};
  })"""
def tap_at(page,loc,x_frac,y_frac):
    q=loc.bounding_box()
    page.touchscreen.tap(q["x"]+q["width"]*x_frac,q["y"]+q["height"]*y_frac)

def run(browser,w,h):
    page=browser.new_page(viewport={"width":w,"height":h},has_touch=True,is_mobile=True,device_scale_factor=1,reduced_motion="reduce")
    errors=[]
    watch(page,errors)
    page.goto(BASE+"/drain-ocean.html")
    page.wait_for_function("window.__DRAIN_OCEAN__?.isReady()",timeout=120000)
    page.wait_for_timeout(200)
    states={}
    def audit(name):
        targets=page.evaluate(MEASURE)
        assert targets and all(x["offsetWidth"]>=44 and x["offsetHeight"]>=44 for x in targets),(name,targets)
        states[name]=targets
        print(w,name,len(targets),[(x["id"],x["width"],x["height"]) for x in targets],flush=True)
    get=lambda:page.evaluate("__DRAIN_OCEAN__.getState()")
    panel=page.locator("#panel")
    original=panel.bounding_box()
    assert abs(original["height"]-169)<1,(w,original)
    audit("initial")
    label=page.locator(".profile-drag-label")
    assert label.text_content()==LABEL and label.get_attribute("aria-label")==LABEL
    page.screenshot(path=str(OUT/f"touch-{w}-initial.png"))
    label.tap();assert get()["profileCollapsed"]
    label.tap();assert not get()["profileCollapsed"]
    # The whole 44px range target, not just the narrow visible track.
    slider=page.locator("#seaSlider")
    for x,y in [(0.25,0.08),(0.75,0.92)]:
        before=get()["seaLevel"]
        tap_at(page,slider,x,y)
        assert get()["seaLevel"]!=before,("sea slider",x,y,before,get()["seaLevel"])
    page.tap("#btnReset")
    assert get()["seaLevel"]==0
    assert panel.bounding_box()["height"]==original["height"]
    page.tap("#mobilePanelToggle")
    page.locator("#sources").evaluate("(e)=>e.open=true")
    for item in page.locator("#drainFaq details").all():item.evaluate("(e)=>e.open=true")
    audit("expanded")
    page.locator("#plateToggle").tap()
    assert get()["showPlates"]
    page.locator("#plateToggle").tap()
    assert not get()["showPlates"]
    page.tap("#btnStartScan")
    assert get()["scan"]["active"] and not get()["scan"]["playing"]
    seek=page.locator("#scanSeek")
    seek.scroll_into_view_if_needed()
    for x,y in [(0.22,0.08),(0.75,0.92)]:
        before=get()["scan"]["step"]
        tap_at(page,seek,x,y)
        assert get()["scan"]["step"]!=before,("scan seek",x,y,before,get()["scan"]["step"])
    audit("scan")
    seek.evaluate("(e)=>{e.value=e.max;e.dispatchEvent(new Event('input'));}")
    page.wait_for_timeout(150)
    # The strip is 3 km wide; estimate its projected half-width in px
    # with horizontal scale from the two 408 km endpoints, conservative +1px.
    line=get()["scan"]["screenLine"]
    gap=panel.bounding_box()["y"]-max(x["y"] for x in line)
    strip_half=abs(line[1]["x"]-line[0]["x"])*1.5/get()["scan"]["axes"]["distanceKm"]
    clearance=gap-strip_half-1
    assert clearance>=12,(w,line,gap,clearance)
    assert panel.bounding_box()["height"]==original["height"]
    states["south_gap"]={"center_px":gap,"conservative_clearance_px":clearance,"drawer_height_px":original["height"]}
    page.screenshot(path=str(OUT/f"touch-{w}-south.png"))
    page.locator("#scanStop").tap()
    assert not get()["scan"]["active"] and label.is_visible()
    verify(errors)
    (OUT/f"touch-{w}-audit.json").write_text(json.dumps(states,ensure_ascii=False,indent=2),encoding="utf-8")
    print(f"{w}x{h} PASS, south clearance>={clearance:.2f}px, drawer {original['height']}px",flush=True)
    page.close()

if __name__=="__main__":
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),
            args=["--enable-unsafe-swiftshader","--use-gl=angle","--use-angle=swiftshader","--no-sandbox"])
        try:
            for w,h in [(390,844),(360,800)]:run(browser,w,h)
        finally:browser.close()
