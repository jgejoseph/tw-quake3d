"""North-to-south scan desktop/mobile/reduced-motion regression."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

def run(browser, name, width, height, reduced=False):
    page=browser.new_page(viewport={"width":width,"height":height}, has_touch=width<500,
                          reduced_motion="reduce" if reduced else "no-preference")
    errors=[]
    page.on("pageerror",lambda err:errors.append(str(err)))
    page.on("console",lambda msg:errors.append(msg.text) if msg.type=="error" else None)
    page.goto(os.environ.get("BASE_URL","http://localhost:8080")+"/drain-ocean.html")
    page.wait_for_function("window.__DRAIN_OCEAN__?.isReady()",timeout=120000)
    original=page.evaluate("""() => {
      __DRAIN_OCEAN__.setProfile({lon:120.1,lat:23.8},{lon:121.8,lat:23.7});
      return __DRAIN_OCEAN__.getState().profileEndpoints;
    }""")
    if width<500: page.click("#mobilePanelToggle")
    page.click("#btnStartScan")
    if not reduced: page.click("#scanPause")
    else: assert page.locator("#scanPlay").is_disabled()
    assert not page.locator("#profileDragOverlay").is_visible()
    assert all(x.is_disabled() for x in page.locator("[data-profile-preset]").all())
    get=lambda:page.evaluate("__DRAIN_OCEAN__.getState()")
    max_step=int(page.get_attribute("#scanSeek","max"))
    geometry=get()["scan"]["geometryId"]
    axes=get()["scan"]["axes"]
    for index, suffix in [(0,"north"),(max_step//2,"mid"),(max_step,"south")]:
        page.locator("#scanSeek").evaluate("(el,i)=>{el.value=i;el.dispatchEvent(new Event('input'))}",index)
        state=get()
        assert state["scan"]["active"] and not state["scan"]["playing"]
        assert state["scan"]["geometryId"]==geometry and state["scan"]["axes"]==axes
        assert state["scan"]["step"]==index
        assert state["scan"]["visible"]
        assert page.is_visible("#scanControls")
        assert "北緯" in page.inner_text("#scanPosition")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if width<500:
            card=page.locator("#profileCard").bounding_box()
            panel=page.locator("#panel").bounding_box()
            for endpoint in state["scan"]["screenLine"]:
                assert card["y"]+card["height"] < endpoint["y"] < panel["y"], (endpoint, card, panel)
                assert 0 < endpoint["x"] < width
        else:
            card=page.locator("#profileCard").bounding_box()
            panel=page.locator("#panel").bounding_box()
            for endpoint in state["scan"]["screenLine"]:
                assert panel["x"]+panel["width"] < endpoint["x"] < card["x"], (endpoint,card,panel)
        if not reduced and os.environ.get("SCAN_SCREENSHOTS"):
            page.screenshot(path=str(Path(os.environ["SCAN_SCREENSHOTS"])/f"scan-{name}-{suffix}.png"))
    page.evaluate("__DRAIN_OCEAN__.setSeaLevel(-100)")
    assert get()["seaLevel"]==-100
    page.keyboard.press("Escape")
    assert not get()["scan"]["active"] and get()["profileEndpoints"]==original
    if width<500: page.click("#mobilePanelToggle")
    page.click("#btnStartScan")
    if not reduced:
        # Start again from north and allow a complete uninterrupted round.
        page.evaluate("""() => {
          window.__scanSamples=[];
          const id=setInterval(()=>{
            const scan=__DRAIN_OCEAN__.getState().scan;
            if(scan.active) window.__scanSamples.push(scan.lat);
            else clearInterval(id);
          },100);
        }""")
        page.wait_for_function("!__DRAIN_OCEAN__.getState().scan.active",timeout=45000)
        samples=page.evaluate("window.__scanSamples")
        assert min(samples) <= 21.9 and max(samples) >= 25.0 and len(set(samples))>8, samples
        assert sum(abs(x-21.9)<1e-6 for x in samples)>=10, "southern endpoint should remain readable"
        assert all(a>=b for a,b in zip(samples,samples[1:])), samples
        print(name,"continuous",len(samples),"samples",max(samples),min(samples),flush=True)
    else: page.click("#scanStop")
    assert get()["profileEndpoints"]==original and not get()["scan"]["visible"] and get()["view"]=="overview"
    # All exit paths restore the original custom line, including close and clear.
    for exit_selector in ["#scanStop", "#btnCloseProfile", "#btnHideProfile"]:
        if width<500: page.click("#mobilePanelToggle")
        page.click("#btnStartScan")
        page.locator(exit_selector).evaluate("(el)=>el.click()")
        assert not get()["scan"]["active"] and get()["profileEndpoints"]==original
    if width<500:
        page.click("#mobilePanelToggle")
        page.click("#btnStartScan")
        page.click("#mobilePanelToggle")
        assert not get()["scan"]["active"] and get()["profileEndpoints"]==original
    assert not errors, errors
    print(name,"PASS",flush=True)
    page.close()

if __name__=="__main__":
    with sync_playwright() as p:
        for name,w,h,reduced in [("desktop",1440,900,False),("mobile",390,844,False),("reduced",390,844,True)]:
            browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),
                args=["--enable-unsafe-swiftshader","--use-gl=angle","--use-angle=swiftshader","--no-sandbox","--disable-dev-shm-usage","--no-zygote"])
            run(browser,name,w,h,reduced)
            browser.close()
