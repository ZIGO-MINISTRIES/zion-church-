import datetime as dt
import unittest
from youtube_feed import build, cutoff, eligible, FeedError, CHANNEL

NOW = dt.datetime(2027, 1, 2, 12, tzinfo=dt.timezone.utc)
A,B,C,D,E,F = ("a"*11,"b"*11,"c"*11,"d"*11,"e"*11,"f"*11)
UP,SE,WO=("UU"+CHANNEL[2:],"PLsermon111","PLworship11")
W1,W2=("PL6lEg6IAlJw1Cn8FVuyc9K271XNwWu5PH","PL6lEg6IAlJw2vtJwN3uBFmXPMNOb6C35E")

def video(vid, published="2026-12-31T11:00:00Z", privacy="public", live="none", channel=CHANNEL):
    return {"id":vid,"snippet":{"channelId":channel,"title":"Example "+vid,"publishedAt":published,
            "liveBroadcastContent":live},"status":{"privacyStatus":privacy,"embeddable":True},
            "liveStreamingDetails":{"actualStartTime":"2027-01-02T11:00:00Z"} if live=="live" else {}}

class Stub:
    def __init__(self, active=True, fail_live=False, new=False, ambiguous=False, fallback=False):
        self.active=active; self.fail_live=fail_live; self.new=new; self.ambiguous=ambiguous; self.fallback=fallback
        self.rows={A:video(A,"2025-01-01T18:30:00Z"),B:video(B,"2025-01-01T18:29:59Z"),
                   C:video(C),D:video(D,privacy="private"),E:video(E,live="live"),F:video(F,"2027-01-02T11:59:00Z")}
    def get(self,endpoint,**params):
        if endpoint=="channels": return {"items":[{"id":CHANNEL,"contentDetails":{"relatedPlaylists":{"uploads":UP}}}]}
        if endpoint=="videos": return {"items":[self.rows[x] for x in params["id"].split(",") if x in self.rows]}
        if endpoint=="search":
            if self.fail_live: raise FeedError("simulated quota limit")
            return {"items":[{"id":{"videoId":E}}] if self.active else []}
        raise AssertionError(endpoint)
    def pages(self,endpoint,**params):
        if endpoint=="playlists":
            for id,title in [(SE,"Sermons")]+([(W1,"Sunday Worship"),(W2,"SUNDAY KANNADA WORSHIP")] if self.fallback else [(WO,"Worship & Praise")])+([("PLextra111","Sermons")] if self.ambiguous else []):
                yield {"id":id,"snippet":{"title":title,"channelId":CHANNEL},"status":{"privacyStatus":"public"}}
        elif endpoint=="playlistItems":
            data={UP:[A,B,C,D,E,C]+([F] if self.new else []),SE:[B,C,A,C],WO:[A,C],W1:[A,C],W2:[A,F]}[params["playlistId"]]
            for id in data:
                yield {"contentDetails":{"videoId":id,"videoPublishedAt":self.rows[id]["snippet"]["publishedAt"]},
                       "snippet":{"publishedAt":"2027-01-02T10:00:00Z"}}
        else: raise AssertionError(endpoint)

class FeedTests(unittest.TestCase):
    def test_rolling_boundary(self):
        self.assertEqual(cutoff(NOW),dt.date(2025,1,2))
        self.assertTrue(eligible("2025-01-01T18:30:00Z",NOW))
        self.assertFalse(eligible("2025-01-01T18:29:59Z",NOW))
        self.assertFalse(eligible("2027-01-02T12:01:00Z",NOW))
        self.assertFalse(eligible("invalid",NOW))
        self.assertEqual(cutoff(dt.datetime(2028,2,29,12,tzinfo=dt.timezone.utc)),dt.date(2026,2,28))
    def test_all_groups_and_dedup(self):
        feed=build(Stub(),CHANNEL,now=NOW)
        self.assertEqual(feed["groups"],{"uploads":[C,A],"sermons":[C,A],"worship":[C,A]})
        self.assertEqual(set(feed["videos"]),{A,C})
        self.assertEqual(feed["playlists"],{"uploads":UP,"sermons":SE,"worship":WO})
    def test_verified_worship_fallback(self):
        feed=build(Stub(fallback=True),CHANNEL,now=NOW)
        self.assertEqual(feed["playlistStatus"]["worship"],"ok")
        self.assertEqual(feed["worshipSources"],[W1,W2])
        self.assertEqual(feed["groups"]["worship"],[F,C,A])
    def test_new_upload(self):
        self.assertEqual(build(Stub(new=True),CHANNEL,now=NOW)["groups"]["uploads"][0],F)
    def test_live_states(self):
        self.assertEqual(build(Stub(),CHANNEL,now=NOW)["live"]["video"]["id"],E)
        self.assertEqual(build(Stub(active=False),CHANNEL,now=NOW)["live"]["state"],"offline")
        self.assertEqual(build(Stub(fail_live=True),CHANNEL,now=NOW)["live"]["state"],"unknown")
    def test_ambiguous_playlist(self):
        feed=build(Stub(ambiguous=True),CHANNEL,now=NOW)
        self.assertEqual(feed["playlistStatus"]["sermons"],"ambiguous")
        self.assertEqual(feed["groups"]["sermons"],[])

if __name__=="__main__": unittest.main()
