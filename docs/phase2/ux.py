"""Run from repo root with localhost:8000 serving the site."""

from playwright.sync_api import sync_playwright
from PIL import Image
from pathlib import Path

out = Path(__file__).parent
with sync_playwright() as pw:
    b = pw.chromium.launch(
        executable_path="/usr/bin/chromium",
        args=["--no-sandbox", "--enable-unsafe-swiftshader"],
    )
    for mobile in [True, False]:
        name = "phone" if mobile else "desktop"
        p = b.new_page(
            viewport=dict(width=390 if mobile else 1280, height=844 if mobile else 800),
            is_mobile=mobile,
            has_touch=mobile,
            reduced_motion="reduce",
            permissions=["clipboard-read", "clipboard-write"],
        )
        p.set_default_timeout(90000)
        p.on("pageerror", lambda e: print(e))
        p.goto("http://localhost:8000/?pose=850,720,350,0,-60,20")
        click = p.tap if mobile else p.click
        click("#enterMap")
        p.wait_for_function(
            'window.__QUAKE_READY__?.quakes && !document.querySelector("#intro")'
        )
        assert p.evaluate(
            "document.documentElement.scrollWidth<=innerWidth && timebar.getBoundingClientRect().bottom<=quickExport.getBoundingClientRect().top"
        )
        print(name, p.evaluate("__cam().position"))
        click("#quickExport")
        p.select_option("#imageFormat", "square")
        assert p.evaluate(
            "exportStatus.getBoundingClientRect().bottom<=panel.getBoundingClientRect().bottom"
        )
        p.screenshot(path=out / (name + "-controls.png"))
        downloads = []
        p.on("download", lambda d: downloads.append(d))
        p.evaluate("""() => {
    window.log=[];
    const record=()=>log.push([Math.round(performance.now()),exportStatus.textContent,savePNG.disabled,copyPNG.disabled]);
    new MutationObserver(record).observe(exportStatus,{childList:true});
    window.lines=[];
    const original=CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText=function(text,x,y,...args){
      if(this.canvas.height===1080 && y>=985) lines.push(text);
      return original.call(this,text,x,y,...args);
    };
  }""")
        for fmt in ["square", "wide"]:
            if fmt == "wide":
                p.select_option("#imageFormat", "wide")
            p.evaluate("log.length=lines.length=0")
            downloads.clear()
            with p.expect_download() as e:
                p.dblclick("#savePNG", delay=30)
            path = (
                out / (name + "-" + fmt + ".png")
                if mobile
                else Path("/tmp/desktop-" + fmt + ".png")
            )
            e.value.save_as(path)
            p.wait_for_function("log.some(r=>r[1]==='')")
            log, lines = p.evaluate("[log,lines]")
            print(name, fmt, len(downloads), log, lines)
            assert len(downloads) == 1 and log[0][1:] == ["產生中…", True, True]
            assert log[-1][0] - log[-2][0] >= 1990
            assert lines[0].startswith("http") and all(
                s.startswith(("&", "?")) for s in lines[1:]
            )
            img = Image.open(path)
            assert img.size == ((1080 if fmt == "square" else 1440), 1080)
            assert img.crop((0, 0, img.width, 720)).getcolors(500) is None
        p.evaluate("""() => {
    log.length=0;
    copyLink.addEventListener('click',()=>setTimeout(()=>copyLink.click(),900),{once:true});
  }""")
        click("#copyLink")
        p.wait_for_function(
            "log.filter(r=>r[1].includes('驗證連結')).length>=2 && log.at(-1)[1]===''"
        )
        log = p.evaluate("log")
        print(name, "refresh", log)
        assert log[-1][0] - log[-2][0] >= 1990
        url = p.evaluate("navigator.clipboard.readText()")
        print(url)
        assert "pose=850,720,350,0,-60,20" in url
        p.goto(url)
        p.wait_for_function("window.__QUAKE_READY__?.quakes")
        assert p.evaluate(
            "Math.abs(__cam().position[0]-850)<0.001 && __state().visible===75147"
        )
        p.close()
