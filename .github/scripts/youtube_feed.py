"""Build a public metadata-only YouTube snapshot on a trusted GitHub runner."""
import datetime as dt
import json
import os
import re
import sys
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import urlopen
from zoneinfo import ZoneInfo

IST = ZoneInfo("Asia/Kolkata")
UTC = dt.timezone.utc
CHANNEL = "UCNv9BRJap2ZK0UCWByTefmQ"
VIDEO = re.compile(r"^[A-Za-z0-9_-]{11}$")
PLAYLIST = re.compile(r"^[A-Za-z0-9_-]{10,100}$")


class FeedError(Exception):
    pass


def timestamp(value):
    try:
        result = dt.datetime.fromisoformat(value.replace("Z", "+00:00"))
        return result if result.tzinfo else None
    except (AttributeError, TypeError, ValueError):
        return None


def cutoff(now):
    today = now.astimezone(IST).date()
    try:
        return today.replace(year=today.year - 2)
    except ValueError:
        return today.replace(year=today.year - 2, day=28)


def eligible(value, now):
    published = timestamp(value)
    return bool(published and published <= now and published.astimezone(IST).date() >= cutoff(now))


class YouTube:
    def __init__(self, key):
        self.key = key
        self.requests = 0

    def get(self, endpoint, **params):
        self.requests += 1
        if self.requests > 150:
            raise FeedError("YouTube per-refresh request budget reached; review channel size and quota.")
        url = "https://www.googleapis.com/youtube/v3/" + endpoint + "?" + urlencode({**params, "key": self.key})
        try:
            with urlopen(url, timeout=25) as response:
                result = json.load(response)
            if not isinstance(result.get("items"), list):
                raise FeedError(f"Unexpected YouTube {endpoint} response.")
            return result
        except HTTPError as exc:
            # Never print exception URLs, query strings, credentials or raw responses.
            raise FeedError(f"YouTube {endpoint} returned HTTP {exc.code}. Check API access/quota.") from None
        except (URLError, TimeoutError, ValueError, OSError):
            raise FeedError(f"YouTube {endpoint} could not be retrieved.") from None

    def pages(self, endpoint, **params):
        token = None
        seen = set()
        while True:
            result = self.get(endpoint, maxResults=50, **params, **({"pageToken": token} if token else {}))
            yield from result["items"]
            token = result.get("nextPageToken")
            if not token:
                return
            if token in seen:
                raise FeedError("YouTube returned a repeated page token.")
            seen.add(token)


def name_key(name):
    return re.sub(r"[^a-z0-9]+", " ", name.lower().replace("&", " and ")).strip()


def playlist_choice(api, playlists, title, explicit, channel):
    if explicit:
        if not PLAYLIST.fullmatch(explicit):
            raise FeedError(f"Invalid playlist ID for {title}.")
        matches = api.get("playlists", part="snippet,status", id=explicit)["items"]
        matches = [p for p in matches if p.get("snippet", {}).get("channelId") == channel
                   and p.get("status", {}).get("privacyStatus") == "public"]
    else:
        matches = [p for p in playlists if name_key(p.get("snippet", {}).get("title", "")) == name_key(title)]
    if len(matches) != 1:
        return None, "missing" if not matches else "ambiguous"
    return matches[0]["id"], "ok"


def playlist_videos(api, playlist, now):
    ids = {}
    for item in api.pages("playlistItems", part="contentDetails", playlistId=playlist):
        details = item.get("contentDetails", {})
        vid = details.get("videoId", "")
        # The playlist's addition date is NOT the video's publication date.
        published = details.get("videoPublishedAt")
        if VIDEO.fullmatch(vid) and (not timestamp(published) or eligible(published, now)):
            ids[vid] = None
    return list(ids)


def details(api, ids):
    rows = []
    for i in range(0, len(ids), 50):
        rows.extend(api.get("videos", part="snippet,status,liveStreamingDetails", id=",".join(ids[i:i+50]))["items"])
    return rows


def public_video(item, channel):
    sn = item.get("snippet", {})
    return (VIDEO.fullmatch(item.get("id", "")) and sn.get("channelId") == channel
            and item.get("status", {}).get("privacyStatus") == "public")


def compact(item):
    sn = item["snippet"]
    return {"id": item["id"], "title": sn.get("title", "YouTube"), "publishedAt": sn.get("publishedAt"),
            "embeddable": item.get("status", {}).get("embeddable") is True}


def build(api, channel, sermon_id="", worship_id="", now=None):
    now = now or dt.datetime.now(UTC)
    matches = api.get("channels", part="contentDetails,snippet", id=channel)["items"]
    if len(matches) != 1 or matches[0].get("id") != channel:
        raise FeedError("Configured YouTube channel not found.")
    uploads = matches[0]["contentDetails"]["relatedPlaylists"]["uploads"]
    playlists = [p for p in api.pages("playlists", part="snippet,status", channelId=channel)
                 if p.get("status", {}).get("privacyStatus") == "public"]
    sermon, ss = playlist_choice(api, playlists, "Sermons", sermon_id, channel)
    worship, ws = playlist_choice(api, playlists, "Worship & Praise", worship_id, channel)
    worship_sources = [worship] if worship else []
    # Existing channel has two verified public worship playlists. Prefer a future
    # exact Worship & Praise playlist or explicit administrator override.
    if not worship_id and ws == "missing":
        fallback = [p["id"] for p in playlists if p["id"] in {
            "PL6lEg6IAlJw1Cn8FVuyc9K271XNwWu5PH",  # Sunday Worship
            "PL6lEg6IAlJw2vtJwN3uBFmXPMNOb6C35E",  # SUNDAY KANNADA WORSHIP
        }]
        if fallback:
            worship_sources = fallback
            worship, ws = fallback[0], "ok"
    # Fetch every relevant playlist page, including nonchronological custom playlists.
    groups = {"uploads": playlist_videos(api, uploads, now),
              "sermons": playlist_videos(api, sermon, now) if sermon else [],
              "worship": list(dict.fromkeys(v for source in worship_sources for v in playlist_videos(api, source, now)))}
    ids = list(dict.fromkeys(v for group in groups.values() for v in group))
    catalog = {}
    for item in details(api, ids):
        sn = item.get("snippet", {})
        if (public_video(item, channel) and eligible(sn.get("publishedAt"), now)
                and sn.get("liveBroadcastContent") not in ("live", "upcoming")):
            catalog[item["id"]] = compact(item)
    groups = {k: sorted((v for v in values if v in catalog),
                        key=lambda v: timestamp(catalog[v]["publishedAt"]), reverse=True)
              for k, values in groups.items()}
    live = {"state": "unknown", "video": None}
    try:
        found = api.get("search", part="snippet", channelId=channel, type="video", eventType="live", maxResults=50)
        active_ids = list(dict.fromkeys(x.get("id", {}).get("videoId", "") for x in found["items"]))
        active_ids = [v for v in active_ids if VIDEO.fullmatch(v)]
        active = [x for x in details(api, active_ids) if public_video(x, channel)
                  and x["snippet"].get("liveBroadcastContent") == "live"
                  and x.get("liveStreamingDetails", {}).get("actualStartTime")
                  and not x.get("liveStreamingDetails", {}).get("actualEndTime")]
        if active:
            v = max(active, key=lambda x: x["liveStreamingDetails"]["actualStartTime"])
            live = {"state": "live", "video": compact(v)}
        elif not found.get("nextPageToken"):
            live = {"state": "offline", "video": None}
    except FeedError as exc:
        print(f"Live status unavailable: {exc}", file=sys.stderr)
    return {"version": 1, "channelId": channel, "generatedAt": now.isoformat(),
            "playlists": {"uploads": uploads, "sermons": sermon, "worship": worship},
            "playlistStatus": {"sermons": ss, "worship": ws}, "worshipSources": worship_sources,
            "videos": catalog, "groups": groups, "live": live}


def main():
    key = os.environ.get("YOUTUBE_API_KEY", "").strip()
    if not key:
        raise FeedError("Missing GitHub Actions secret YOUTUBE_API_KEY. No website deployed.")
    output = Path(sys.argv[1])
    payload = build(YouTube(key), CHANNEL, os.environ.get("YOUTUBE_SERMONS_PLAYLIST_ID", "").strip(),
                    os.environ.get("YOUTUBE_WORSHIP_PLAYLIST_ID", "").strip())
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    for kind, status in payload["playlistStatus"].items():
        if status != "ok":
            print(f"::warning::YouTube {kind} playlist {status}; configure the exact public playlist ID.")
    print("YouTube snapshot:", len(payload["videos"]), "eligible videos; live:", payload["live"]["state"])
    print("Playlist IDs:", json.dumps(payload["playlists"]))
    print("Worship source IDs:", json.dumps(payload["worshipSources"]))


if __name__ == "__main__":
    try:
        main()
    except (FeedError, KeyError, TypeError, ValueError, OSError) as exc:
        print(str(exc) if isinstance(exc, FeedError) else "YouTube snapshot could not be generated safely.", file=sys.stderr)
        sys.exit(1)
