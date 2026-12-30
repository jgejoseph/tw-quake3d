"""Run from repo root with localhost:8080 serving the project."""
from playwright.sync_api import sync_playwright
from check_browser import watch, verify
errors = []
import fitz

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--enable-unsafe-swiftshader'])
    page = browser.new_page()
    # Software WebGL can delay the first interactive map frame on CI.
    page.set_default_timeout(180000)
    watch(page, errors)
    page.goto('http://localhost:8080/?view=map')
    # v0.6.0 keeps the classroom in the dedicated exploration tab.
    page.click('#tabExplore')
    classroom = page.locator('a[href="./classroom.html"]')
    classroom.wait_for()
    link_box = classroom.bounding_box()
    panel_box = page.locator('#panel').bounding_box()
    assert link_box["y"] + link_box["height"] <= panel_box["y"] + panel_box["height"]
    classroom.click()
    page.set_default_timeout(30000)
    page.wait_for_selector('main')
    assert page.locator('link[rel=icon]').get_attribute('href')=='./assets/favicon.png'
    assert page.evaluate('''async()=> (await fetch(document.querySelector("link[rel=icon]").href)).ok''')
    page.add_init_script('''window.labels=[]
        const original=CanvasRenderingContext2D.prototype.fillText
        CanvasRenderingContext2D.prototype.fillText=function(...args){
          if(this.canvas.width===1440) labels.push(args[0])
          return original.apply(this,args)
        }''')
    page.goto('http://localhost:8080/classroom.html?task=bad&level=1&from=teacher&x=1&x=2#unit')
    page.wait_for_selector('main')
    assert page.url.endswith('?task=1&level=1&from=teacher&x=1&x=2#unit')
    page.locator('nav a').nth(1).click()
    assert page.url.endswith('?task=2&level=1&from=teacher&x=1&x=2#unit')
    page.go_back()
    assert page.url.endswith('?task=1&level=1&from=teacher&x=1&x=2#unit')
    page.click('#attach')
    page.wait_for_selector('#printBtn:enabled')
    page.select_option('#level',index=2)
    assert page.is_disabled('#printBtn') and not page.is_visible('#preview')
    page.click('#attach')
    page.click('#preview')
    assert page.url.endswith('?task=1&level=2&from=teacher&x=1&x=2#unit')
    assert page.evaluate('labels.at(-1)===location.href && document.querySelector("#prompt").textContent.includes(guide.textContent)', arg=None)
    page.goto('http://localhost:8080/classroom.html')
    page.wait_for_selector('main')
    for n in range(1, 4):
        page.locator('nav a').nth(n-1).click()
        page.wait_for_selector('main')
        print(page.url, flush=True)
        assert page.locator("canvas").evaluate("c=>{const p=c.getContext('2d').getImageData(0,0,30,70).data;return !p.some((v,i)=>i%4===0 && v>100)}")
        assert page.is_disabled('#printBtn')
        page.emulate_media(media='print')
        assert not page.is_visible('#sheet')
        page.emulate_media(media='null')
        graph = page.locator('canvas').evaluate('c=>c.toDataURL()')
        texts = set()
        for k in [0,1,2]:
            page.select_option('#level',index=k)
            texts.add(page.inner_text('#guide'))
            assert graph == page.locator('canvas').evaluate('c=>c.toDataURL()')
        assert len(texts)==3
        page.click('#attach')
        page.wait_for_selector('#printBtn:enabled')
        page.click('summary')
        assert '2374' in page.inner_text('#lab')
        for name,w,h in [('mobile',390,844),('desktop',1440,960)]:
            page.set_viewport_size(dict(width=w,height=h))
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            page.screenshot(path=f'docs/phase4/{name}{n}.png',full_page=True)
        page.set_viewport_size(dict(width=390,height=844))
        page.click('#zoom')
        assert page.evaluate('chart.scrollWidth>chart.clientWidth')
        assert page.evaluate('document.querySelector("details").offsetTop>attach.offsetTop')
        page.click('#zoom')
        page.click('#preview')
        assert page.evaluate('labels.at(-1)===location.href')
        assert page.evaluate('sheet.getBoundingClientRect().right<=innerWidth')
        if n==1:
            page.locator('#sheet').screenshot(path='docs/phase4/preview.png')
        path=f'docs/phase4/task{n}.pdf'
        page.emulate_media(media='print')
        page.pdf(path=path,prefer_css_page_size=True)
        page.emulate_media(media='null')
        doc=fitz.open(path)
        assert len(doc)==1 and doc[0].get_images()
        assert "2026-11-10" in doc[0].get_text()
        assert "非預測" in doc[0].get_text()
        assert [im[2:4] for im in doc[0].get_images()] == [(1440,1080)]
        assert abs(doc[0].rect.width-595)<2 and abs(doc[0].rect.height-842)<2
        assert all(doc[0].rect.contains(fitz.Rect(b[:4])) for b in doc[0].get_text('blocks'))
    plain=browser.new_page(java_script_enabled=False)
    watch(plain, errors)
    plain.goto('http://localhost:8080/classroom.html')
    assert '請啟用 JavaScript' in plain.inner_text('body') and not plain.is_visible('#loading')
    browser.close()
    verify(errors)
