"""Desktop and mobile exploration entrypoints; serve repo on localhost:8080."""
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    for name, width, height in [('desktop', 1440, 900), ('mobile', 390, 844)]:
        browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'),
                                    args=['--enable-unsafe-swiftshader'])
        page = browser.new_page(viewport={'width': width, 'height': height}, has_touch=name=='mobile')
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.set_default_timeout(180000)
        page.goto('http://localhost:8080/?view=map',wait_until='domcontentloaded')
        page.wait_for_function('window.__QUAKE_READY__ && !window.__QUAKE_READY__.error')
        assert page.evaluate('window.__QUAKE_READY__.visible') == 75147
        assert page.locator('#intro').count() == 0
        assert not page.locator('#sound').is_checked()
        assert page.locator('#tabSettings').get_attribute('aria-selected') == 'true'
        if name == 'mobile':
            assert page.locator('#panel').evaluate('(p)=>p.classList.contains("collapsed")')
            page.click('#exploreBtn')
        else:
            page.click('#tabExplore')
        page.wait_for_function('tabExplore.getAttribute("aria-selected")==="true"')
        for url in ['./depth-compare.html','./tectonics.html','./drain-ocean.html','./classroom.html']:
            assert page.locator(f'#edu a[href="{url}"]').is_visible()
        assert page.evaluate('document.documentElement.scrollWidth===innerWidth')
        if name == 'mobile':
            assert page.evaluate('panel.getBoundingClientRect().bottom <= timebar.getBoundingClientRect().top')
            assert page.evaluate("getComputedStyle(quakeHint).visibility==='hidden'")
            assert page.evaluate("[...phead.querySelectorAll('button')].filter(el=>el.getBoundingClientRect().width).every(el=>el.getBoundingClientRect().right <= phead.getBoundingClientRect().right)")
            page.click('#collapse')
            assert page.locator('#tabSettings').get_attribute('aria-selected')=='true'
            page.click('#collapse')
            assert page.locator('#panel').evaluate('(p)=>p.classList.contains("collapsed")')
        else:
            page.locator('#tabExplore').press('ArrowLeft')
            assert page.locator('#tabSettings').get_attribute('aria-selected')=='true'
            assert page.locator('#drainMapLink').get_attribute('href')=='./drain-ocean.html'
        assert not errors, errors
        print(name, 'PASS: exploration links, navigation, timeline, count, sound', flush=True)
        browser.close()
