"""One-time branch acceptance test; actual feed, isolated static browser."""
import json
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path("public").resolve()
feed=json.loads((root/"assets/youtube-feed.json").read_text())
handler=partial(SimpleHTTPRequestHandler,directory=str(root))
server=ThreadingHTTPServer(("127.0.0.1",0),handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
origin=f"http://127.0.0.1:{server.server_port}"
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,args=["--no-sandbox"])
        for width,height,language in [(1440,900,"en"),(768,950,"hi"),(390,844,"kn")]:
            page=browser.new_page(viewport={"width":width,"height":height})
            page.add_init_script("localStorage.setItem('zion-lang',"+json.dumps(language)+")")
            page.route("https://**/*",lambda route:route.abort())
            errors=[]
            page.on("pageerror",lambda error:errors.append(str(error)))
            for path,group,limit in [("live","uploads",15),("sermons","sermons",9),("songs","worship",9)]:
                page.goto(origin+"/#watch/"+path,wait_until="domcontentloaded")
                expected=min(len(feed["groups"][group]),limit)
                if expected:
                    page.wait_for_function("(n)=>document.querySelectorAll('.media-card').length===n",arg=expected,timeout=20000)
                    assert page.locator(".media-card").count()==expected
                    assert page.locator(".media-card").first.locator("h3").inner_text().strip()
                    assert page.evaluate("Array.from(document.querySelectorAll('.media-card')).every(e=>e.getBoundingClientRect().width<=innerWidth+2)")
                else:
                    page.wait_for_function("!document.body.innerText.includes('Loading YouTube videos…')")
                print(f"Verified browser {width}px {language}: {path}; {expected} initial cards")
            assert not errors, errors
            page.close()
        browser.close()
finally:
    server.shutdown()
