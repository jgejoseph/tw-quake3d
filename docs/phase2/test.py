from playwright.sync_api import sync_playwright

pw = sync_playwright().start()
b = pw.chromium.launch(
    executable_path="/usr/bin/chromium",
    args=["--no-sandbox", "--enable-unsafe-swiftshader"],
)
for mobile in [False, True]:
    p = b.new_page(
        viewport=dict(width=390 if mobile else 1280, height=844 if mobile else 800),
        is_mobile=mobile,
        has_touch=mobile,
        permissions=["clipboard-read", "clipboard-write"],
        reduced_motion="reduce",
    )
    p.on("pageerror", lambda e: print(e))
    p.goto("http://localhost:8000/")
    p.click("#enterMap", timeout=60000)
    p.wait_for_timeout(1000)
    from PIL import Image

    name = "mobile" if mobile else "desktop"
    p.set_default_timeout(60000)
    if mobile:
        p.click("#collapse")

    def copy_link():
        p.click("#copyLink")
        p.wait_for_function("exportStatus.textContent.includes('驗證連結')")
        return p.evaluate("navigator.clipboard.readText()")

    print(name, copy_link())
    for fmt in ["clean", "square", "wide"]:
        if fmt == "square":
            p.locator("#magMin").press("ArrowRight")
            p.locator('[data-view="east"]:visible').click()
        if fmt == "wide":
            p.locator("#realH").check()
        p.select_option("#imageFormat", fmt)
        with p.expect_download() as d:
            p.click("#savePNG")
        path = "/tmp/" + name + fmt + ".png"
        d.value.save_as(path)
        img = Image.open(path)
        assert (
            img.size
            == dict(
                square=(1080, 1080),
                wide=(1440, 1080),
                clean=tuple(p.viewport_size.values()),
            )[fmt]
        )
        assert (
            len(set(img.crop((0, 0, img.width, min(img.height, 720))).getdata())) > 500
        )
        p.click("#copyPNG")
        p.wait_for_function("exportStatus.textContent==='已複製圖片'")
        assert p.evaluate(
            "navigator.clipboard.read().then(items=>items[0].types.includes('image/png'))"
        )
        print(fmt, img.size, p.inner_text("#sample"), p.inner_text("#relief"))
        if fmt == "square":
            p.screenshot(path="docs/phase2/" + name + ".png")
    url = copy_link()
    print(url)
    before = p.evaluate(
        "[__cam().position,__cam().target,sample.textContent,relief.textContent]"
    )
    p.goto(url)
    p.wait_for_function("window.__QUAKE_READY__?.quakes")
    after = p.evaluate(
        "[__cam().position,__cam().target,sample.textContent,relief.textContent]"
    )
    print(before, after)
    assert before[2:] == after[2:]
    assert all(
        abs(a - b) < 0.001 for i in range(2) for a, b in zip(before[i], after[i])
    )
    p.close()
b.close()
