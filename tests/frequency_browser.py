"""Run against the project served on localhost:8080, without initializing WebGL."""
from playwright.sync_api import sync_playwright
from check_browser import watch, verify
errors = []

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
    page = browser.new_page()
    watch(page, errors)
    page.goto("http://localhost:8080/tests/frequency.html")
    result = page.evaluate("""async () => {
        const {frequency} = await import('/assets/frequency.mjs')
        const html = await (await fetch('/index.html')).text()
        const ui = new DOMParser().parseFromString(html, 'text/html')
        document.body.replaceChildren(ui.querySelector('#frequency'))
        const canvas = document.querySelector('#gr')
        const context = canvas.getContext('2d')
        const data = {lonA:[120,121,121,122], yearA:[1999,2000,2009,2010], magA:[3.1,3.7,4,5]}
        const results = []
        for(const [m,decade] of [[3.1,''],[3.7,''],[3.7,'2000'],[3.7,'1980']]){
            const select = document.querySelector('#decade')
            if(decade) select.add(new Option(decade,decade))
            select.value = decade
            const rows = [0,1,2,3].filter(i=>data.magA[i]>=m)
            frequency(rows,data,{y0:1999,y1:2010,m})
            const pixels = context.getImageData(0,0,canvas.width,canvas.height).data
            const dot = pixels.some((v,i)=>i%4===0 && v===128 && pixels[i+1]===230 && pixels[i+2]===221)
            results.push([parseInt(document.querySelector('#grInfo').textContent),dot])
        }
        return results
    }""")
    assert result == [[4, True], [3, True], [2, True], [0, False]], result
    print("Chromium canvas counts and visible dots", result)
    browser.close()
    verify(errors)
