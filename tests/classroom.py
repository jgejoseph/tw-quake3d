"""Run from repo root with localhost:8080 serving the project."""
from playwright.sync_api import sync_playwright
import fitz

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--enable-unsafe-swiftshader'])
    page = browser.new_page()
    page.on('pageerror', lambda error: print(error))
    page.goto('http://localhost:8080/?view=map')
    page.locator('a[href="./classroom.html"]').click(timeout=30000)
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
    browser.close()
