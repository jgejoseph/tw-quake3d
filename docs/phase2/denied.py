from playwright.sync_api import sync_playwright
from PIL import Image

with sync_playwright() as pw:
    b = pw.chromium.launch(
        executable_path="/usr/bin/chromium",
        args=["--no-sandbox", "--enable-unsafe-swiftshader"],
    )
    p = b.new_page(
        viewport=dict(width=390, height=844),
        is_mobile=True,
        has_touch=True,
        reduced_motion="reduce",
    )
    p.set_default_timeout(90000)
    p.goto("http://localhost:8000/")
    p.tap("#enterMap")
    p.tap("#quickExport")
    p.select_option("#imageFormat", "square")
    s = p.context.new_cdp_session(p)
    for name in ["clipboard-write", "clipboard-read"]:
        s.send(
            "Browser.setPermission",
            {
                "permission": {"name": name},
                "setting": "denied",
                "origin": "http://localhost:8000",
                "browserContextId": s.send("Target.getTargetInfo")["targetInfo"][
                    "browserContextId"
                ],
            },
        )
    p.evaluate(
        """window.historyLog=[];new MutationObserver(()=>historyLog.push([Math.round(performance.now()),exportStatus.textContent])).observe(exportStatus,{childList:true})"""
    )
    print(
        p.evaluate(
            "async()=>[typeof ClipboardItem,(await navigator.permissions.query({name:'clipboard-write'})).state]"
        )
    )

    def download(button):
        with p.expect_download() as d:
            p.tap(button)
        img = Image.open(d.value.path())
        print(
            button, d.value.suggested_filename, img.size, p.inner_text("#exportStatus")
        )
        assert (
            img.size == (1080, 1080)
            and len(img.crop((0, 0, 1080, 720)).getcolors(500) or []) == 0
        )

    p.tap("#copyPNG")
    p.wait_for_function(
        "historyLog.some(r=>r[1].includes('失敗')) && !exportStatus.textContent"
    )
    print(p.inner_text("#exportStatus"))
    download("#savePNG")
    p.once("dialog", lambda d: (print(d.message, d.default_value), d.dismiss()))
    p.tap("#copyLink")
    p.evaluate("Object.defineProperty(window,'ClipboardItem',{value:undefined})")
    download("#copyPNG")
    print(p.evaluate("historyLog"))
    b.close()
