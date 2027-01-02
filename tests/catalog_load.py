"""Serve checkout on localhost:8080, run python tests/catalog_load.py before mobile desktop."""
from playwright.sync_api import sync_playwright
import sys

with sync_playwright() as pw:
    for mode in sys.argv[2:]:
        browser = pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--enable-unsafe-swiftshader'])
        w,h = {'mobile': (390,844), 'desktop': (1200,630)}[mode]
        page = browser.new_page(viewport=dict(width=w,height=h), has_touch=mode=='mobile')
        page.set_default_timeout(180000)
        page.on('pageerror',lambda e:print(str(e)[:200]))
        page.on('console',lambda m:print(m.text[:150]) if m.type=='error' else None)
        session = page.context.new_cdp_session(page)
        session.send('Network.enable')
        session.send('Network.setCacheDisabled',{'cacheDisabled':True})
        if mode=='mobile':
            session.send('Network.emulateNetworkConditions',dict(
                offline=False,latency=80,downloadThroughput=1250000,uploadThroughput=375000))
        page.add_init_script("""function checkReady(){
            if(window.__QUAKE_READY__?.visible) requestAnimationFrame(()=>window.tim=performance.now())
            else requestAnimationFrame(checkReady)
        }
        requestAnimationFrame(checkReady)""")
        page.goto('http://localhost:8080/?view=map',wait_until='domcontentloaded')
        page.wait_for_function('window.tim')
        print(browser.version,mode,page.evaluate("""[tim,__QUAKE_READY__.visible,__QUAKE_READY__.quakes,
          performance.getEntriesByType("resource").filter(r=>r.name.includes("earthquake"))
            .map(r=>[r.name,r.encodedBodySize,r.responseEnd])]"""))
        page.wait_for_timeout(1200)
        page.screenshot(path='/tmp/'+sys.argv[1]+mode+'.png',timeout=120000)
        browser.close()
