"""Drain-ocean browser regression. Run against a localhost build (default :8080)."""
import os

from playwright.sync_api import sync_playwright


def check(browser, mode, width, height):
    phone = mode == "mobile"
    page = browser.new_page(viewport={"width": width, "height": height}, has_touch=phone)
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    # Software rendering can be slow; wait for state rather than arbitrary sleep.
    page.goto(os.environ.get("BASE_URL", "http://localhost:8080").rstrip("/") + "/drain-ocean.html")
    page.wait_for_function("window.__DRAIN_OCEAN__?.isReady()", timeout=120000)
    page.evaluate("__DRAIN_OCEAN__.setSeaLevel(0)")
    # Actual disconnected low-elevation terrain in the ETOPO grid.
    assert page.evaluate("__DRAIN_OCEAN__.sampleOceanThreshold(120.17083333333333,23.354166666666664)>=0")
    assert page.evaluate("__DRAIN_OCEAN__.sampleOceanThreshold(122.8,23)<0")
    default = page.evaluate("__DRAIN_OCEAN__.getState().profileEndpoints")
    assert default is not None
    if phone:
        page.click("#mobilePanelToggle")
    page.click('[data-view="ew-profile"]')
    page.wait_for_function("""__DRAIN_OCEAN__.getState().viewPitch > 12 &&
        __DRAIN_OCEAN__.getState().viewPitch < 15 &&
        __DRAIN_OCEAN__.getState().hasProfile""", timeout=120000)
    assert page.is_visible("#profileCard")
    state = page.evaluate("__DRAIN_OCEAN__.getState()")
    assert state["profile3DCount"] > 0
    assert state["profileEndpoints"] == default
    if phone:
        assert not page.locator("#panel").evaluate("(panel) => panel.classList.contains('expanded')")
    page.evaluate("__DRAIN_OCEAN__.setProfile({lon:120.24,lat:23.94},{lon:121.3,lat:23.5})")
    page.evaluate("__DRAIN_OCEAN__.setView('overview')")
    page.evaluate("__DRAIN_OCEAN__.setView('ew-profile')")
    assert page.evaluate("__DRAIN_OCEAN__.getState().profileEndpoints") == {
        "a": {"lon": 120.24, "lat": 23.94}, "b": {"lon": 121.3, "lat": 23.5}}
    page.evaluate("__DRAIN_OCEAN__.setSeaLevel(-100)")
    assert page.evaluate("__DRAIN_OCEAN__.getState().seaLevel") == -100
    assert page.get_attribute("a.back-link", "href") == "./index.html?view=map"
    assert not errors, errors
    print(mode, "PASS", flush=True)
    page.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        for mode, width, height in [("desktop", 1440, 900), ("mobile", 390, 844)]:
            browser = playwright.chromium.launch(
                executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
                args=["--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader", "--no-sandbox"])
            try:
                check(browser, mode, width, height)
            finally:
                browser.close()
