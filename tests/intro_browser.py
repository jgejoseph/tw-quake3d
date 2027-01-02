"""Browser regression for v0.6.0 two-stage startup with held responses.

Run with Python Playwright + Chromium. CHROMIUM_PATH and CHROMIUM_ARGS can
override the executable/flags. A local threaded server holds terrain or quake
responses independently, without modifying the source data.

INTRO_SCENARIO=partial|terrain|revisit|manual and INTRO_VIEWPORT=desktop|mobile
optionally select a single scenario for slow headless software renderers.
"""
import os
import pathlib
import shlex
import threading
import time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
ERRORS = []

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        held = self.server.held.get(path)
        if held is not None and not held.wait(120):
            self.send_error(503, "Timed-out test response")
            return
        try:
            return super().do_GET()
        except (BrokenPipeError, ConnectionResetError):
            pass

def wait(page, expression):
    page.wait_for_function(expression, timeout=120000)

def ready(page):
    wait(page, "window.__QUAKE_READY__ && !window.__QUAKE_READY__.error")
    assert page.evaluate("window.__QUAKE_READY__.visible") == 75578
    assert page.evaluate("window.__QUAKE_READY__.quakes") == 933736
    assert page.evaluate("!play.disabled")
    assert "載入中" not in page.locator("#yearText").text_content()

server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(ROOT)))
server.held = {}
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"

try:
    with sync_playwright() as p:
        for device, viewport in (("desktop",{"width":1440,"height":900}),("mobile",{"width":390,"height":844})):
            if os.environ.get("INTRO_VIEWPORT", device) != device:
                continue
            for scenario in ("fast","partial","terrain","revisit","manual"):
                if os.environ.get("INTRO_SCENARIO",scenario) != scenario:
                    continue
                # Fresh browser per scenario isolates cache and software-WebGL resources.
                browser = p.chromium.launch(
                    executable_path=os.environ.get("CHROMIUM_PATH", "/usr/bin/chromium"),
                    args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader", *shlex.split(os.environ.get("CHROMIUM_ARGS",""))],
                )
                page = browser.new_page(viewport=viewport)
                page.set_default_timeout(120000)
                page.add_init_script("""
                  window.atlasEvents = { atlasenter: [], atlasstart: [] };
                  for (const name of Object.keys(atlasEvents)) {
                    addEventListener(name, () => atlasEvents[name].push(performance.now()));
                  }
                """)
                page.on("pageerror", lambda e: ERRORS.append(str(e)))
                page.on("console", lambda m: ERRORS.append(m.text) if m.type == "error" else None)
                requests = {}
                page.on("request", lambda r: requests.setdefault(r.url.rsplit("/",1)[-1],time.monotonic()))
                try:
                    if scenario == "fast":
                        page.goto(url,wait_until="domcontentloaded")
                        wait(page, "!document.querySelector('#intro')")
                        ready(page)
                        assert page.evaluate("atlasEvents.atlasenter[0] < performance.getEntriesByName('tq3d.quakesReady')[0].startTime")
                        print(device,"unheld catalog decode finishes only after map enters",flush=True)
                    elif scenario == "partial":
                        gate = threading.Event()
                        server.held["/data/earthquakes.default.bin"] = gate
                        page.goto(url, wait_until="domcontentloaded")
                        wait(page, "window.__TERRAIN_READY__")
                        assert {"terrain_int16.bin", "county-2025-03-18.geojson", "earthquakes.default.bin"} <= set(requests)
                        assert page.evaluate("play.disabled && !window.__QUAKE_READY__")
                        wait(page, "!document.querySelector('#intro')")
                        assert page.evaluate("atlasEvents.atlasenter.length === 1 && atlasEvents.atlasstart.length === 0")
                        assert page.locator("#yearText").text_content() == "地震資料載入中…"
                        # Desktop center and mobile top-center avoid panels.
                        x,y = (viewport["width"]*.64,viewport["height"]*.35)
                        before = page.evaluate("window.__cam().position")
                        page.mouse.move(x,y); page.mouse.down()
                        page.mouse.move(x+32,y+24,steps=3); page.mouse.up()
                        wait(page, f"JSON.stringify(window.__cam().position)!==JSON.stringify({before})")
                        wait(page, "mapGuide.hidden && localStorage.getItem('tq3d.mapGuideSeen')==='1'")
                        gate.set()
                        ready(page)
                        result=page.evaluate("""({
                          map:atlasEvents.atlasenter[0],
                          terrain:performance.getEntriesByName('tq3d.terrainReady')[0].startTime,
                          quakes:performance.getEntriesByName('tq3d.quakesReady')[0].startTime
                        })""")
                        print(device, "terrain before held catalog; no auto sound; drag hides guide",result,flush=True)
                    elif scenario == "terrain":
                        gate=threading.Event()
                        server.held["/data/terrain_int16.bin"]=gate
                        page.goto(url,wait_until="domcontentloaded")
                        page.wait_for_timeout(2800)
                        assert page.locator("#intro").count()==1
                        assert page.evaluate("!window.__TERRAIN_READY__ && !window.__QUAKE_READY__ && play.disabled")
                        gate.set()
                        wait(page, "!document.querySelector('#intro')")
                        ready(page)
                        assert page.evaluate("atlasEvents.atlasstart.length===0")
                        print(device,"held terrain waits past 2.5s then enters",flush=True)
                    elif scenario == "revisit":
                        page.add_init_script("""
                          localStorage.setItem('tq3d.introEntered','1');
                          localStorage.setItem('tq3d.mapGuideSeen','1');
                          sessionStorage.clear();
                        """)
                        page.goto(url,wait_until="domcontentloaded")
                        assert page.locator("#intro").count()==0
                        ready(page)
                        assert page.locator("#mapGuide").is_hidden()
                        print(device, "localStorage revisit without sessionStorage skips intro and guide",flush=True)
                    else:
                        # Hold only the automatic deadline in this manual-path test:
                        # software WebGL can take longer than the default 2.5s window.
                        # Other scenarios exercise the real automatic timing.
                        page.add_init_script("""
                          const actualTimeout=window.setTimeout;
                          window.setTimeout=function(fn,delay,...args) {
                            if(delay===2500 && String(fn).includes('introElapsed')) delay=120000;
                            return actualTimeout.call(this,fn,delay,...args);
                          };
                        """)
                        page.emulate_media(reduced_motion="reduce")
                        page.goto(url,wait_until="domcontentloaded")
                        wait(page, "window.__TERRAIN_READY__")
                        page.locator("#enterMap").click()
                        wait(page, "!document.querySelector('#intro')")
                        assert page.evaluate("atlasEvents.atlasstart.length===1 && atlasEvents.atlasenter.length===1")
                        ready(page)
                        print(device, "manual trusted entry (automatic timer held only in this test)",flush=True)
                finally:
                    for held in server.held.values():
                        held.set()
                    server.held.clear()
                    browser.close()
finally:
    for held in server.held.values():
        held.set()
    server.shutdown()
    server.server_close()
assert not ERRORS,ERRORS
print("PASS intro/browser startup")
