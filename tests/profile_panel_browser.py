"""Full visible profile after selecting a preset and custom A–A′, on phone and desktop."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from check_browser import watch, verify

out=Path('docs/v0.6.1/profile-panel')
out.mkdir(parents=True,exist_ok=True)
errors=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--enable-unsafe-swiftshader'])
    for w,h in [(360,800),(390,844),(1440,900)]:
        phone=w<=760
        page=browser.new_page(viewport={'width':w,'height':h},is_mobile=phone,has_touch=phone,device_scale_factor=1)
        watch(page,errors)
        page.set_default_timeout(120000)
        page.goto('http://localhost:8080/?view=map')
        page.wait_for_selector('#verify:enabled')
        tap=page.tap if phone else page.click
        tap('#verify')
        assert page.locator('#sectionEmpty').is_visible() and not page.locator('#section').is_visible()
        assert not page.evaluate('frequency.open')
        tap('[data-route=center]')
        page.wait_for_function("profile.value==='center' && layers.textContent.startsWith('示意交點')")
        def visible_plot():
            page.wait_for_function("""()=>{
                const c=section.getBoundingClientRect(), p=lab.getBoundingClientRect(), h=lab.querySelector('header').getBoundingClientRect(), t=timebar.getBoundingClientRect();
                return !lab.hidden && profileBlock.open && !profileResult.hidden && c.width>100 && c.height>100 &&
                    c.top>=h.bottom-1 && c.left>=p.left && c.right<=p.right+1 && c.bottom<=p.bottom-1 &&
                    Math.abs(c.width/c.height-660/640)<0.015 && lab.scrollTop<=1 &&
                    (innerWidth>760 || p.bottom<=t.top+1) && lab.scrollWidth<=lab.clientWidth+1;
            }""")
            return page.evaluate("""()=>{const c=section.getBoundingClientRect(),p=lab.getBoundingClientRect(),t=timebar.getBoundingClientRect();return {canvas:[c.width,c.height,c.top,c.bottom],panel:[p.top,p.bottom],timelineTop:t.top,scrollTop:lab.scrollTop}}""")
        print(w,h,'preset',visible_plot(),flush=True)
        if phone: assert not page.evaluate('profileSettings.open')
        page.screenshot(path=out/f'preset-{w}.png')
        tap('#hideLab');assert page.evaluate('lab.hidden')
        tap('#verify');visible_plot()
        if not page.evaluate('profileSettings.open'):tap('#profileSettings > summary')
        tap('#drawLine')
        assert page.evaluate('lab.hidden')
        if phone:
            page.touchscreen.tap(w//2-42,h//2)
            page.wait_for_function("pickHint.textContent.includes('終點')")
            page.touchscreen.tap(w//2+42,h//2)
        else:
            page.mouse.click(w//2-90,h//2)
            page.mouse.click(w//2+90,h//2)
        page.wait_for_function("profile.value==='custom'")
        print(w,h,'custom',visible_plot(),flush=True)
        assert not page.evaluate('sectionDialog.open')
        if phone:assert not page.evaluate('profileSettings.open')
        page.screenshot(path=out/f'custom-{w}.png')
        tap('#energyBlock > summary')
        assert page.locator('#energyBlock .plain-explanation').is_visible()
        for value,expected in [(7,'M7 約是 M5 的 1,000 倍能量'),(6,'M6 約是 M5 的 32 倍能量')]:
            page.evaluate('(x)=>{energy.value=x;energy.dispatchEvent(new Event("input",{bubbles:true}))}',value)
            assert page.locator('#energyRatio').inner_text()==expected
        page.evaluate("energy.value=7;energy.dispatchEvent(new Event('input',{bubbles:true}))")
        page.evaluate('lab.scrollTop=lab.scrollHeight')
        if phone:
            assert page.evaluate("energyBlock.querySelector('.plain-explanation').getBoundingClientRect().top>=lab.querySelector('header').getBoundingClientRect().bottom && energy.getBoundingClientRect().bottom<=lab.getBoundingClientRect().bottom")
            page.screenshot(path=out/f'energy-{w}.png')
        assert not page.evaluate('frequency.open')
        tap('#frequency > summary')
        assert page.locator('#frequency .plain-explanation').inner_text()=='小地震很多、大地震很少：規模每大 1 級，地震數量大約少 10 倍。'
        assert page.locator('#frequency .plain-explanation').is_visible()
        assert page.locator('#gr').is_visible()
        assert page.locator('#frequency').inner_text().find('早期小規模地震紀錄不完整')>=0
        print(w,h,'energy and G–R PASS',flush=True)
        if w==390:
            page.goto('http://localhost:8080/?view=map&profile=center')
            page.wait_for_function("profile.value==='center' && sectionInfo.textContent")
            print(w,h,'shared profile',visible_plot(),flush=True)
        page.close()
    browser.close()
    verify(errors)
