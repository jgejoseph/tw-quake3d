"""Serve the repo on localhost:8080 and run with Python Playwright + Chromium."""
from playwright.sync_api import sync_playwright
from check_browser import watch, verify
errors = []

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path='/usr/bin/chromium',
                                         args=['--enable-unsafe-swiftshader'])
    def load(url):
        page = browser.new_page(permissions=["clipboard-read","clipboard-write"],viewport={"width":1440,"height":960})
        watch(page, errors)
        page.set_default_timeout(180000)
        page.goto(url)
        page.wait_for_function("window.__state && sectionInfo.textContent && layers.textContent.includes('交點')")
        return page

    page = load("http://localhost:8080/?view=map&profile=north")
    restored = page.evaluate("""async () => {
      function change(el,value,type='input'){
        el.value=value
        el.dispatchEvent(new Event(type,{bubbles:true}))
      }
      const info=()=>[sample.textContent,sectionInfo.textContent,grInfo.textContent]
      const check=(ok,msg)=>{if(!ok) throw Error(msg+JSON.stringify(info()))}
      frequency.open=true
      change(region,'all','change')
      const n=el=>Number(el.textContent.match(/[0-9,]+(?= 筆)/)[0].replaceAll(',',''))
      check(n(sample)===n(grInfo),'initial count')
      change(profileWidth,0)
      const narrow=n(sectionInfo)
      change(profileWidth,2)
      check(n(sectionInfo)>narrow,'width')
      const pixels=section.toDataURL()
      change(profileScale,2,'change')
      check(section.toDataURL()!==pixels && sectionInfo.textContent.includes('×2'),'scale')
      for(const [control,value] of [[magMin,5],[year,2010]]){
        const before=info()
        change(control,value)
        await new Promise(resolve=>setTimeout(resolve,100))
        check(info().every((s,i)=>s!==before[i]) && n(sample)===n(grInfo),'filter '+control.id)
      }
      change(region,'east','change')
      const east=n(grInfo)
      change(region,'west','change')
      check(n(grInfo)+east===n(sample),'regions')
      change(decade,2000,'change')
      check(n(grInfo)>0 && n(grInfo)<n(sample)-east,'decade')
      change(energy,6)
      check(energyRatio.textContent.includes('32'),'M6')
      change(energy,7)
      check(energyRatio.textContent.includes('1,000'),'M7')
      change(colorMode,'year','change')
      const deadline=performance.now()+15000
      while(!sectionInfo.textContent.includes('年份') && performance.now()<deadline) await new Promise(resolve=>setTimeout(resolve,100))
      check(sectionInfo.textContent.includes('年份'),'color')
      drawLine.click()
      for(const x of [660,780]) document.querySelector('#app canvas').dispatchEvent(new MouseEvent('click',{clientX:x,clientY:430,bubbles:true}))
      check(profile.value==='custom' && !lab.hidden,'draw')
      await copyLink.onclick()
      const link=await navigator.clipboard.readText()
      check(link.includes("pose="),"verification link")
      return [link,sectionInfo.textContent,endpoints.textContent,info()]
    }""")
    print(restored,flush=True)
    page.close()
    fresh = load(restored[0])
    assert fresh.evaluate('[sectionInfo.textContent,endpoints.textContent]') == restored[1:3]
    for fmt, size in [('wide',(1440,1080)), ('square',(1080,1080))]:
        fresh.wait_for_function('!savePNG.disabled')
        with fresh.expect_download() as result:
            fresh.evaluate('(fmt)=>{imageFormat.value=fmt; savePNG.click()}', fmt)
        import struct
        assert struct.unpack('>II', result.value.path().read_bytes()[16:24]) == size
    print('PASS')
    browser.close()
    verify(errors)
