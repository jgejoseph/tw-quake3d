"""Verify drain-ocean FAQ text against terrain and actual profile scale.
Serve repository on localhost:8080; requires Chromium and Playwright.
"""
import json
import math
import os
import re
import struct
from pathlib import Path
from playwright.sync_api import sync_playwright
from check_browser import watch, verify

ROOT = Path(__file__).resolve().parent.parent
meta = json.loads((ROOT/'data/terrain_meta.json').read_text())
raw = (ROOT/'data/terrain_int16.bin').read_bytes()
height = struct.unpack(f'<{len(raw)//2}h', raw)
assert min(height) == meta['zmin'] == -6838
width_km = (meta['lon_last']-meta['lon_first'])*111.32*math.cos(math.radians(23.5))
assert round(width_km) == 613 and round(abs(min(height))/1000/width_km*100, 1) == 1.1

errors = []
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),
                                args=['--enable-unsafe-swiftshader'])
    for w,h in [(1440,900),(390,844)]:
        page = browser.new_page(viewport={'width':w,'height':h}, has_touch=w<760)
        watch(page,errors)
        page.goto('http://localhost:8080/drain-ocean.html')
        page.wait_for_function('window.__DRAIN_OCEAN__?.isReady()', timeout=120000)
        if w<760:
            page.click('#mobilePanelToggle')
        faq = page.locator('#drainFaq')
        assert faq.evaluate('(el)=>el.nextElementSibling.id') == 'sources'
        entries = faq.locator('details')
        assert entries.count() == 4 and faq.locator('details[open]').count() == 0
        for i in range(4):
            item = entries.nth(i)
            item.locator('summary').click()
            assert item.locator('p').is_visible()
            assert item.get_attribute('open') is not None
            item.locator('summary').click()
            assert item.get_attribute('open') is None
        text = faq.text_content()
        for word in ('613 公里','6,838 公尺','1.1%','陸地 ×15、海底 ×5','自動掃描','垂直放大倍率','外海相連'):
            assert word in text
        assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
        page.click('[data-profile-preset=central]')
        page.wait_for_selector('#profileCard')
        note = page.locator('#profileScaleNote').text_content()
        multiplier = float(re.search(r'×([\d.]+)',note)[1])
        dims = page.evaluate("""() => ({w:profileCanvas.clientWidth,h:profileCanvas.clientHeight,
            km:__DRAIN_OCEAN__.getState().profileKm})""")
        expected=(dims['h']-42)*dims['km']/((dims['w']-70)*11)
        assert abs(multiplier-expected)<0.4, (multiplier,expected,dims)
        print(f'{w}x{h} FAQ 4/4, vertical scale ×{multiplier}',flush=True)
        page.close()
    browser.close()
verify(errors)
