"""Browser acceptance checks for the compact daily-verse banner."""
import datetime as dt
import json
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(Path("public").resolve())))
threading.Thread(target=server.serve_forever,daemon=True).start()
origin=f"http://127.0.0.1:{server.server_port}"
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,args=["--no-sandbox"])
        for width,height,language in [(1440,900,"en"),(768,950,"hi"),(390,844,"kn")]:
            page=browser.new_page(viewport={"width":width,"height":height})
            page.clock.install(time=dt.datetime(2027,1,2,18,29,tzinfo=dt.timezone.utc))
            page.add_init_script("localStorage.setItem('zion-lang',"+json.dumps(language)+")")
            page.route("https://**/*",lambda route:route.abort())
            errors=[]
            page.on("pageerror",lambda error:errors.append(str(error)))
            page.goto(origin+"/#home",wait_until="domcontentloaded")
            banner=page.locator(".od-reading.daily-verse-banner")
            banner.wait_for(state="visible",timeout=20000)
            assert page.locator(".daily-verse-banner").count()==1
            assert banner.bounding_box()["height"]<=105,(width,banner.bounding_box())
            assert banner.bounding_box()["width"]<=width+2
            assert page.locator(".daily-verse-window").evaluate("(el)=>el.getBoundingClientRect().width>0")
            assert page.locator(".daily-verse-track").evaluate("(el)=>getComputedStyle(el).animationName==='zigo-daily-verse-scroll'")
            assert page.locator(".daily-verse-repeat").get_attribute("aria-hidden")=="true"
            # Full existing verse set is unique and traversed once before repeating.
            assert page.evaluate("new Set(Array.from({length:DAILY_VERSES.length},(_,i)=>dailyVerseForDate(Date.UTC(2027,0,2)+i*86400000)[1])).size===DAILY_VERSES.length")
            first=banner.locator(".daily-verse-reference").first.inner_text()
            old=banner.get_attribute("data-verse-day")
            page.clock.fast_forward(62000)
            page.wait_for_function("(old)=>document.querySelector('.daily-verse-banner').dataset.verseDay!==old",arg=old)
            assert banner.locator(".daily-verse-reference").first.inner_text()!=first
            # Pause exposes the complete verse; resume restores the compact animation.
            toggle=banner.locator(".daily-verse-toggle")
            toggle.click()
            assert toggle.get_attribute("aria-pressed")=="true"
            assert banner.locator(".daily-verse-repeat").is_hidden()
            assert banner.locator(".daily-verse-track").evaluate("(e)=>getComputedStyle(e).animationName==='none'")
            toggle.click()
            assert toggle.get_attribute("aria-pressed")=="false"
            assert banner.locator(".daily-verse-track").evaluate("(e)=>getComputedStyle(e).animationName==='zigo-daily-verse-scroll'")
            page.emulate_media(reduced_motion="reduce")
            assert banner.locator(".daily-verse-repeat").is_hidden()
            assert toggle.is_hidden()
            assert banner.locator(".daily-verse-track").evaluate("(e)=>getComputedStyle(e).animationName==='none'")
            assert not errors,errors
            print(f"PASS {width}px {language}: compact banner, unique daily sequence, IST midnight update, pause/resume, reduced motion")
            page.close()
        browser.close()
finally:
    server.shutdown()
