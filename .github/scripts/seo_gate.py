from html.parser import HTMLParser
import argparse
from pathlib import Path
from urllib.request import urlopen
from xml.etree import ElementTree

ORIGIN = "https://www.zigoministries.org/"
DESCRIPTION = "Zion Miracle Harvest Church, part of ZIGO Ministries, Bengaluru. Watch live, request prayer, plan your first visit and learn about our church."


class Homepage(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.tags = []
        self.feed(source.decode("utf-8"))

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))

    def meta(self, name):
        return [a.get("content", "") for t, a in self.tags if t == "meta" and a.get("name", "").lower() == name]


def verify_seo(index, robots, sitemap, headers=()):
    page = Homepage(index)
    canonical = [a.get("href") for t, a in page.tags if t == "link" and "canonical" in a.get("rel", "").lower().split()]
    if page.meta("robots") != ["index, follow"] or any("noindex" in a.get("content", "").lower() or "nofollow" in a.get("content", "").lower() for t, a in page.tags if t == "meta" and a.get("name", "").lower() in {"robots", "googlebot", "bingbot"}):
        raise ValueError("Public homepage indexing rules changed")
    if page.meta("description") != [DESCRIPTION] or canonical != [ORIGIN]:
        raise ValueError("Public homepage description or canonical URL changed")
    expected = {"user-agent: *", "allow: /", "sitemap: " + ORIGIN + "sitemap.xml"}
    rules = {line.split("#", 1)[0].strip() for line in robots.decode("utf-8").splitlines()}
    if {line.lower() for line in rules if line} != {line.lower() for line in expected}:
        raise ValueError("Public robots.txt changed")
    ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
    root = ElementTree.fromstring(sitemap)
    if root.tag != ns + "urlset" or [node.text for node in root.findall(f"{ns}url/{ns}loc")] != [ORIGIN]:
        raise ValueError("Public sitemap changed")
    if any(word in h.lower() for h in headers for word in ("noindex", "nofollow", "none")):
        raise ValueError("Live X-Robots-Tag blocks indexing or following")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--directory", type=Path)
    args = parser.parse_args()
    if args.directory:
        verify_seo(*[(args.directory / name).read_bytes() for name in ("index.html", "robots.txt", "sitemap.xml")])
        print("Public build SEO checks passed")
        raise SystemExit(0)
    with urlopen(ORIGIN, timeout=20) as homepage, urlopen(ORIGIN + "robots.txt", timeout=20) as robots, urlopen(ORIGIN + "sitemap.xml", timeout=20) as sitemap:
        verify_seo(homepage.read(), robots.read(), sitemap.read(), homepage.headers.get_all("X-Robots-Tag", []))
    print("Live SEO checks passed")
