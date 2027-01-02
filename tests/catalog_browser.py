"""Serve on localhost:8080. Verify both map datasets and a failed binary request."""
from playwright.sync_api import sync_playwright
from check_browser import watch, verify

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--enable-unsafe-swiftshader'])
    p = b.new_page(viewport={'width': 800,'height': 650})
    p.set_default_timeout(180000)
    errors, requests = [], []
    watch(p,errors)
    p.on('request',lambda req: requests.append(req.url.split('/')[-1]) if 'earthquakes.' in req.url else None)
    p.on('dialog',lambda d:d.accept())
    url='http://localhost:8080/?view=map&profile=north'
    p.goto(url,wait_until='domcontentloaded')
    p.wait_for_function('window.__state && sectionInfo.textContent')
    p.evaluate("frequency.open=true")
    p.wait_for_function('grInfo.textContent.includes("75,578")')
    assert requests==['earthquakes.default.bin']
    assert p.evaluate('!__QUAKE_READY__.complete && __QUAKE_READY__.loaded===75578')
    initial=p.evaluate('[sectionInfo.textContent,__state().rank,__deep().dt]')
    p.evaluate('allData.click();allData.click()')
    p.wait_for_function('window.__QUAKE_READY__.complete && grInfo.textContent.includes("1935")')
    print(p.evaluate('[__state().visible,sectionInfo.textContent,grInfo.textContent,__deep().dt]'),flush=True)
    assert p.evaluate('__state().rank.length===10 && __state().visible>75578 && __QUAKE_READY__.loaded===933736')
    p.evaluate('magMin.value=0;magMin.dispatchEvent(new Event("input"))')
    p.wait_for_function('grInfo.textContent.includes("933,736") && sectionInfo.textContent.includes("1935")')
    with p.expect_download() as dl:
        p.evaluate("imageFormat.value='wide';savePNG.click()")
    assert dl.value.path().stat().st_size>10000
    p.evaluate('allData.click()')
    p.wait_for_function('grInfo.textContent.includes("75,578")')
    assert initial==p.evaluate('[sectionInfo.textContent,__state().rank,__deep().dt]')
    p.evaluate('allData.click()')
    assert requests==['earthquakes.default.bin','earthquakes.rest.bin']
    print('upgrade, full export and return OK',flush=True)
    requests.clear()
    p.route('**/earthquakes.rest.bin',lambda route:route.fulfill(status=200,body='invalid'))
    p.goto(url+'&yearFrom=1935&minMag=0',wait_until='domcontentloaded')
    p.wait_for_function('window.__state && __state().visible===933736')
    assert requests==['earthquakes.default.bin','earthquakes.rest.bin','earthquakes.csv']
    print('shared link and CSV fallback OK')
    b.close()
    verify(errors)
