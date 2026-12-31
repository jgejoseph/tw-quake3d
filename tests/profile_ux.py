"""Run against localhost:8080. Capture actual downloads and UI at both sizes."""
from pathlib import Path
import os
from PIL import Image
from playwright.sync_api import sync_playwright
from check_browser import watch, verify

out=Path('docs/profile-ux')
out.mkdir(parents=True,exist_ok=True)
errors=[]
base='http://localhost:8080/?view=map'

def download(page,button,name,size=None):
    with page.expect_download() as result:
        page.click(button)
    image=Image.open(result.value.path())
    image.load()
    print(name,image.size,flush=True)
    if size:
        assert image.size==size
    w,h=image.size
    assert image.crop((0,h-70,390,h)).convert('L').getextrema()[1]>220
    image.save('/tmp/'+name+'.png')
    return image

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--enable-unsafe-swiftshader'])
    for mode,w,h in [('desktop',1280,800),('mobile',390,844)]:
        phone=mode=='mobile'
        page=browser.new_page(viewport=dict(width=w,height=h),has_touch=phone,
                              permissions=['clipboard-read','clipboard-write'])
        page.set_default_timeout(120000)
        watch(page,errors)
        page.on('pageerror',lambda exc: print(exc,flush=True))
        if os.getenv('SLOW_GPU'):
            # Limit continuous animation on CPU-only Chromium. Do not replace rendering or inputs.
            page.add_init_script("""const raf=window.requestAnimationFrame.bind(window)
                window.requestAnimationFrame=cb=>window.__state ?
                  setTimeout(()=>raf(cb),45000) : raf(cb)""")
        page.goto(base+'&extra=keep#map')
        page.wait_for_selector('#verify:enabled')
        if page.locator('#collapse').get_attribute('aria-expanded')=='true':
            page.click('#collapse')
        page.click('#quickExport')
        assert page.is_visible('#exportDialog #imageFormat')
        assert page.evaluate("panel.classList.contains('collapsed') && document.activeElement===imageFormat")
        if phone:
            assert page.evaluate('exportDialog.getBoundingClientRect().bottom<=timebar.getBoundingClientRect().top')
        page.screenshot(path=out/f'{mode}-export.png')
        if not phone:
            clean=download(page,'#savePNG','clean')
            page.wait_for_selector('#imageFormat:enabled')
        page.select_option('#imageFormat','square')
        download(page,'#savePNG',mode+'-square',(1080,1080))
        page.keyboard.press('Escape')
        page.wait_for_selector('#exportDialog',state='hidden')
        assert page.evaluate("document.activeElement===quickExport")
        page.click('#verify')
        page.wait_for_selector('#drawLine')
        assert page.evaluate('routes.scrollWidth===routes.clientWidth')
        page.screenshot(path=out/f'{mode}-choices.png')
        if phone:
            page.tap('#drawLine')
            page.touchscreen.tap(w//2-42,h//2)
            page.touchscreen.tap(w//2+42,h//2)
        else:
            page.focus('#drawLine')
            for key in ['Enter','ArrowLeft','Enter','ArrowRight','ArrowRight','Enter']:
                page.keyboard.press(key)
        print(page.url,flush=True)
        page.wait_for_function("profile.value==='custom' && layers.textContent.includes('交點')", polling=100)
        assert page.get_attribute('#drawLine','aria-pressed')=='true'
        def open_settings():
            if not page.evaluate('profileSettings.open'):
                page.click('#profileSettings > summary')
        snapshot="""()=>JSON.stringify([year.value,magMin.value,__cam(),imageFormat.value])"""
        before=page.evaluate(snapshot)
        def check_clear():
            assert page.evaluate(snapshot)==before
            assert page.evaluate("""!profile.value && sectionTools.hidden && transect.hidden && pickHint.hidden &&
                !sectionDialog.open && !document.querySelector('#routes [aria-pressed=true]') &&
                !sectionInfo.textContent && !location.search.includes('profile')""")
        open_settings()
        page.click('#clearSection')
        check_clear()
        page.click('#drawLine')
        page.mouse.click(w//2,h//2)
        page.wait_for_function("pickHint.textContent.includes('終點')", polling=100)
        page.click('#pickBar [data-clear]')
        check_clear()
        page.click('[data-route=center]')
        open_settings()
        page.click('#zoomSection')
        page.click('#sectionDialog [data-clear]')
        check_clear()
        page.click('[data-route=north]')
        open_settings()
        page.click('#zoomSection')
        page.screenshot(path=out/f'{mode}-zoom.png')
        assert page.evaluate('sectionDialog.scrollWidth===sectionDialog.clientWidth')
        if phone:
            page.tap('#sectionDialog button')
        else:
            page.keyboard.press('Escape')
        img=download(page,'#saveSection',mode+'-section')
        assert img.width==2160 and img.height>=1440
        img.save(out/'section.png')
        page.click('#quickExport')
        assert page.input_value('#imageFormat')=='square'
        page.select_option('#imageFormat','wide')
        download(page,'#savePNG',mode+'-wide',(1440,1080))
        page.wait_for_selector('#copyLink:enabled')
        page.click('#copyLink')
        page.wait_for_selector("#exportStatus:not(:empty)")
        url=page.evaluate('navigator.clipboard.readText()')
        assert 'profile=north' in url
        page.goto(url)
        page.wait_for_function("profile.value==='north' && sectionInfo.textContent", polling=100)
        assert page.get_attribute('[data-route=north]','aria-pressed')=='true'
        open_settings()
        page.click('#clearSection')
        assert 'extra=keep' in page.url and page.url.endswith('#map') and 'profile' not in page.url
        page.reload()
        page.wait_for_selector('#verify:enabled')
        assert page.evaluate("!profile.value && sectionTools.hidden && transect.hidden")
        page.close()
    page=browser.new_page()
    watch(page,errors)
    page.on('pageerror',lambda exc: print(exc,flush=True))
    page.goto('http://localhost:8080/classroom.html?task=1')
    page.click('#attach')
    download(page,'#state a','classroom',(1440,1080))
    browser.close()
    verify(errors)
