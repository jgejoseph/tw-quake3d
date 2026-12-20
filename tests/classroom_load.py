"""One cold navigation, one warm reload, then two in-page changes on localhost."""
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    page = browser.new_page(viewport={'width':390,'height':844})
    page.add_init_script("""new MutationObserver(()=>{
        if(document.querySelector('main:not([hidden])') && !window.readyMs)
            requestAnimationFrame(()=>requestAnimationFrame(()=>window.readyMs=performance.now()))
    }).observe(document,{attributes:true,subtree:true})""")
    for state in ['cold','warm']:
        if state=='cold':
            page.goto('http://localhost:8080/classroom.html?task=1&level=1')
        else:
            page.reload()
        page.wait_for_function('window.readyMs')
        print(state,page.evaluate("""()=>{
          const {duration,transferSize,decodedBodySize}=performance.getEntriesByType('resource')
            .find(e=>e.name.endsWith('earthquakes.csv'))
          return {readyMs,duration,transferSize,decodedBodySize}
        }"""))
    page.evaluate('window.sameDocument=true')
    for n in [2,3]:
        page.locator('nav a').nth(n-1).click()
        assert page.evaluate('window.sameDocument')
        assert page.evaluate("performance.getEntriesByType('resource').filter(e=>e.name.endsWith('earthquakes.csv')).length")==1
    page.go_back()
    assert '主震後七天' in page.inner_text('h1')
    browser.close()
