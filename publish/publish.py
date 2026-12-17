#!/usr/bin/env python3
"""Publishing hub for this channel: uploads approved videos to YouTube and schedules them.

    python3 publish/publish.py check     validate every videos/*/post.json (no network)
    python3 publish/publish.py run       upload what is approved and not yet done (GitHub Actions)
    python3 publish/publish.py verify    print which YouTube channel the keys belong to
    python3 publish/publish.py uploads   list every video on the channel (read-only)
    SLUG=<slug> python3 publish/publish.py golive   make one uploaded, approved video public now (owner's request only)

A video is posted when videos/<slug>/post.json has "approved": true and the file is on branch media/<slug>
(publish/stage_media.sh). The result is written to videos/<slug>/published.json. Keys come from the
environment (repository secrets YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN) and are never printed.
The script refuses to post unless the connected channel is the one in publish/config.json. Standard library only.
"""
import json, os, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
CONFIG = json.loads((ROOT / "publish/config.json").read_text())
TZ = ZoneInfo(CONFIG.get("timezone", "Europe/Berlin"))
API = "https://www.googleapis.com/youtube/v3"
UPLOAD = "https://www.googleapis.com/upload/youtube/v3"
MAX_ATTEMPTS = 3
THUMB_WAIT = 15 * 60


class NotSetUp(Exception):
    pass


def http(method, url, headers=None, data=None, timeout=600):
    """Returns (status, headers, body bytes). Raises RuntimeError with the server's message on 4xx/5xx."""
    req = urllib.request.Request(url, data=data, method=method, headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, dict(r.headers), r.read()
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"{method} {url.split('?')[0]} -> {e.code}: {e.read().decode(errors='replace')[:400]}")


class YouTube:
    def __init__(self, send=http):
        self.send = send
        missing = [k for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN") if not os.environ.get(k)]
        if missing:
            raise NotSetUp("missing secrets: " + ", ".join(missing))
        body = urllib.parse.urlencode({"client_id": os.environ["YT_CLIENT_ID"], "client_secret": os.environ["YT_CLIENT_SECRET"],
                                       "refresh_token": os.environ["YT_REFRESH_TOKEN"], "grant_type": "refresh_token"}).encode()
        _, _, raw = send("POST", "https://oauth2.googleapis.com/token", {"Content-Type": "application/x-www-form-urlencoded"}, body)
        self.auth = {"Authorization": "Bearer " + json.loads(raw)["access_token"]}

    def get(self, path):
        return json.loads(self.send("GET", API + path, self.auth)[2])

    def me(self):
        items = self.get("/channels?part=snippet,contentDetails&mine=true").get("items", [])
        if not items:
            raise RuntimeError("the connected Google account has no YouTube channel")
        ch = items[0]
        return {"id": ch["id"], "title": ch["snippet"]["title"], "uploads": ch["contentDetails"]["relatedPlaylists"]["uploads"]}

    def locked_me(self):
        me, want = self.me(), CONFIG["youtube"].get("channel_id", "")
        if not want or me["id"] != want:
            raise RuntimeError(f"connected to channel {me['title']} ({me['id']}) but publish/config.json expects {want!r}; refusing to post")
        return me

    def list_uploads(self, me):
        """[{id, title, privacy, when (UTC ISO: publishAt if scheduled, else publishedAt), duration}]"""
        out, page = [], ""
        while True:
            d = self.get(f"/playlistItems?part=contentDetails&maxResults=50&playlistId={me['uploads']}" + (f"&pageToken={page}" if page else ""))
            ids = [i["contentDetails"]["videoId"] for i in d.get("items", [])]
            if ids:
                for v in self.get("/videos?part=snippet,status,contentDetails&id=" + ",".join(ids)).get("items", []):
                    out.append({"id": v["id"], "title": v["snippet"]["title"], "privacy": v["status"]["privacyStatus"],
                                "when": v["status"].get("publishAt") or v["snippet"]["publishedAt"], "duration": v["contentDetails"].get("duration", "")})
            page = d.get("nextPageToken", "")
            if not page:
                return out

    def list_stats(self, me):
        """[{id, title, privacy, when, duration, views, likes, comments}] (views and so on are 0 until YouTube reports them)"""
        rows = self.list_uploads(me)
        for i in range(0, len(rows), 50):
            got = {v["id"]: v.get("statistics", {}) for v in
                   self.get("/videos?part=statistics&id=" + ",".join(r["id"] for r in rows[i:i + 50])).get("items", [])}
            for r in rows[i:i + 50]:
                st = got.get(r["id"], {})
                r.update(views=int(st.get("viewCount", 0)), likes=int(st.get("likeCount", 0)), comments=int(st.get("commentCount", 0)))
        return rows

    def upload(self, post, video_path, when, now):
        y = post["youtube"]
        status = {"selfDeclaredMadeForKids": bool(y.get("made_for_kids", False)), "containsSyntheticMedia": bool(y.get("synthetic_media", False))}
        if when > now:
            status.update(privacyStatus="private", publishAt=when.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"))
        else:
            status.update(privacyStatus="public")
        meta = {"snippet": {"title": y["title"], "description": y.get("description", ""), "tags": y.get("tags", []),
                            "categoryId": str(y.get("category_id") or CONFIG["youtube"].get("category_id", "27")),
                            "defaultLanguage": CONFIG.get("language", "en")}, "status": status}
        size = os.path.getsize(video_path)
        _, headers, _ = self.send("POST", UPLOAD + "/videos?uploadType=resumable&part=snippet,status",
                                  {**self.auth, "Content-Type": "application/json; charset=UTF-8",
                                   "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(size)}, json.dumps(meta).encode())
        location = next(v for k, v in headers.items() if k.lower() == "location")
        _, _, raw = self.send("PUT", location, {**self.auth, "Content-Type": "video/mp4", "Content-Length": str(size)}, Path(video_path).read_bytes(), 1800)
        return json.loads(raw)["id"]

    def go_public(self, vid, y):
        """Make a scheduled (private) video public at once; leaving publishAt out clears the schedule."""
        body = {"id": vid, "status": {"privacyStatus": "public", "selfDeclaredMadeForKids": bool(y.get("made_for_kids", False)),
                                      "containsSyntheticMedia": bool(y.get("synthetic_media", False))}}
        self.send("PUT", API + "/videos?part=status", {**self.auth, "Content-Type": "application/json"}, json.dumps(body).encode())

    def processed(self, vid):
        items = self.get(f"/videos?part=processingDetails,status&id={vid}").get("items", [])
        return bool(items) and items[0].get("status", {}).get("uploadStatus") == "processed"

    def set_thumbnail(self, vid, image):
        kind = "image/png" if str(image).endswith(".png") else "image/jpeg"
        self.send("POST", UPLOAD + f"/thumbnails/set?videoId={vid}&uploadType=media", {**self.auth, "Content-Type": kind}, Path(image).read_bytes())


def parse_when(text):
    return datetime.strptime(text, "%Y-%m-%d %H:%M").replace(tzinfo=TZ)


def load_posts():
    return sorted((p.parent.name, json.loads(p.read_text())) for p in (ROOT / "videos").glob("*/post.json"))


def thumbnail_file(slug, y):
    names = [y["thumbnail"]] if y.get("thumbnail") else ["thumbnail.jpg", "thumbnail.png"]
    for n in names:
        p = ROOT / "videos" / slug / n
        if p.is_file():
            return p
    return None


def validate(slug, post):
    errs, y = [], post.get("youtube") or {}
    if not isinstance(post.get("approved"), bool):
        errs.append('"approved" must be true or false')
    try:
        parse_when(post.get("publish_at", ""))
    except ValueError:
        errs.append('"publish_at" must look like "2026-12-24 19:00" (Central European time)')
    title = y.get("title", "")
    if not title or len(title) > 100:
        errs.append("youtube.title is missing or over 100 characters")
    if "<" in title or ">" in title:
        errs.append("youtube.title must not contain < or >")
    if len(y.get("description", "")) > 5000:
        errs.append("youtube.description is over 5000 characters")
    if sum(len(t) + 3 for t in y.get("tags", [])) > 500:
        errs.append("youtube.tags are too long together")
    if y.get("thumbnail"):
        t = ROOT / "videos" / slug / y["thumbnail"]
        if not t.is_file():
            errs.append(f"thumbnail {y['thumbnail']} is missing")
        elif t.stat().st_size > 2_000_000:
            errs.append("thumbnail is over 2 MB")
    return errs


def check():
    bad = 0
    for slug, post in load_posts():
        for e in validate(slug, post):
            bad += 1
            print(f"{slug}: {e}")
    print("post.json files:", len(load_posts()), "problems:", bad)
    return 1 if bad else 0


def fetch_video(slug):
    """The staged file from branch media/<slug> -> a local path."""
    subprocess.run(["git", "fetch", "-q", "--depth", "1", "origin", f"media/{slug}"], cwd=ROOT, check=True)
    out = Path(os.environ.get("RUNNER_TEMP", "/tmp")) / f"{slug}.mp4"
    with open(out, "wb") as f:
        subprocess.run(["git", "show", "FETCH_HEAD:video.mp4"], cwd=ROOT, check=True, stdout=f)
    return out


def save_state(slug, state):
    p = ROOT / "videos" / slug / "published.json"
    p.write_text(json.dumps(state, indent=1) + "\n")
    if os.environ.get("GITHUB_ACTIONS"):
        for cmd in (["git", "add", str(p)], ["git", "-c", "user.name=publish-hub", "-c", "user.email=noreply@github.com", "commit", "-q", "-m", f"Published state: {slug}"],
                    ["git", "pull", "-q", "--rebase", "origin", "main"], ["git", "push", "-q", "origin", "HEAD:main"]):
            subprocess.run(cmd, cwd=ROOT, check=False)


QUOTA_RETRY = timedelta(hours=2)   # YouTube's daily upload limit is a wait, not a failure (2026-12-08, as on the other hubs)
QUOTA_STALE = timedelta(hours=1)   # a held video whose slot passed by more than this waits for a new slot, never goes out late
QUOTA_MARKS = ("uploadLimitExceeded", "exceeded the number of videos they may upload", "quotaExceeded",
               "rateLimitExceeded", "userRateLimitExceeded")


def quota_limited(err):
    return bool(err) and any(m in err for m in QUOTA_MARKS)


def slot_holders(entries):
    """One video per slot, always (owner, 2026-12-08: "every channel ... always 1 slot per video"): for each
    publish_at the holder is the video already on YouTube, else the first approved one in order."""
    holders = {}
    for uploaded in (True, False):
        for slug, post, state in entries:
            if post.get("approved") is True and post.get("youtube") and not validate(slug, post) \
                    and bool(state.get("youtube", {}).get("done")) == uploaded:
                holders.setdefault(parse_when(post["publish_at"]), slug)
    return holders


def run(yt=None, now=None, fetch=fetch_video, save=save_state, wait=time.sleep):
    now = now or datetime.now(timezone.utc)
    todo, entries = [], []
    # earliest publish_at first, so when YouTube's upload limit stops a run, the video due soonest went up
    for slug, post in sorted(load_posts(), key=lambda x: (str(x[1].get("publish_at") or "~"), x[0])):
        sp = ROOT / "videos" / slug / "published.json"
        entries.append((slug, post, json.loads(sp.read_text()) if sp.exists() else {}))
    holders = slot_holders(entries)
    for slug, post, state in entries:
        y = state.setdefault("youtube", {})
        needs_thumb = y.get("done") and y.get("thumbnail") == "pending"
        if not (post.get("approved") is True and post.get("youtube") and not validate(slug, post)):
            continue
        if not y.get("done"):
            when = parse_when(post["publish_at"])
            holder = holders.get(when)
            if holder != slug:
                print(f"{slug}: not uploaded: its slot {post['publish_at']} is held by {holder}; give it a free slot")
                if y.get("slot_conflict") != holder:
                    y["slot_conflict"] = holder
                    save(slug, state)
                continue
            if quota_limited(y.get("last_error")):
                if now > when + QUOTA_STALE:
                    if not y.get("needs_new_slot"):
                        y["needs_new_slot"] = True
                        save(slug, state)
                    print(f"{slug}: held by YouTube's upload limit past its slot; waiting for a new publish_at")
                    continue
                last = y.get("last_attempt")
                if last and now < datetime.strptime(last, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc) + QUOTA_RETRY:
                    continue
            elif y.get("attempts", 0) >= MAX_ATTEMPTS:
                continue
        if needs_thumb or not y.get("done"):
            todo.append((slug, post, state))
    if not todo:
        print("nothing to publish")
        return 0
    yt = yt or YouTube()
    me, failed = yt.locked_me(), 0
    quota_hit = False
    for slug, post, state in todo:
        y = state["youtube"]
        if quota_hit and not y.get("done"):
            continue   # YouTube's upload limit is reached: no more uploads in this run
        try:
            if not y.get("done"):
                existing = [u for u in yt.list_uploads(me) if u["title"] == post["youtube"]["title"]]
                if existing:                      # a run that died after uploading: never post twice
                    vid = existing[0]["id"]
                else:
                    y["attempts"] = y.get("attempts", 0) + 1
                    vid = yt.upload(post, fetch(slug), parse_when(post["publish_at"]), now)
                y.update(done=True, id=vid, url=f"https://www.youtube.com/shorts/{vid}", publish_at=post["publish_at"],
                         uploaded=now.strftime("%Y-%m-%dT%H:%M:%SZ"), thumbnail="pending")
                y.pop("last_error", None)
                save(slug, state)
                print(f"{slug}: uploaded {y['url']}")
            thumb = thumbnail_file(slug, post["youtube"])
            if not thumb:
                y["thumbnail"] = "none"
            else:
                waited = 0
                while not yt.processed(y["id"]) and waited < THUMB_WAIT:
                    wait(30)
                    waited += 30
                if yt.processed(y["id"]):
                    try:
                        yt.set_thumbnail(y["id"], thumb)
                        y["thumbnail"] = "set"
                    except RuntimeError as e:
                        y["thumbnail"] = "refused: " + str(e)[:200]
            save(slug, state)
        except Exception as e:                      # noqa: BLE001 - record and move on to the next video
            if not y.get("done") and quota_limited(str(e)):   # a wait, not an attempt: tried again after QUOTA_RETRY
                quota_hit = True
                y["attempts"] = max(0, y.get("attempts", 1) - 1)
                y["quota_waits"] = y.get("quota_waits", 0) + 1
                y["last_error"] = str(e)[:400]
                y["last_attempt"] = now.strftime("%Y-%m-%dT%H:%M:%SZ")
                save(slug, state)
                print(f"{slug}: waiting: YouTube's daily upload limit is reached; tried again after {QUOTA_RETRY}")
                continue
            failed += 1
            y["last_error"] = str(e)[:400]
            save(slug, state)
            print(f"{slug}: ERROR {y['last_error']}")
    return 1 if failed else 0


def verify():
    try:
        me = YouTube().me()
        want = CONFIG["youtube"].get("channel_id", "")
        print(f"youtube: connected to {me['title']} ({me['id']}); config.json expects {want or 'nothing yet'}"
              + ("" if me["id"] == want else "  <- put this id in publish/config.json to allow posting"))
    except NotSetUp as e:
        print(f"youtube: not set up ({e})")
    return 0


def golive(slug=None, yt=None, save=save_state):
    """Owner asked to post one already-uploaded video now instead of at its slot: SLUG=<slug> publish.py golive"""
    slug = slug or os.environ.get("SLUG", "")
    sp = ROOT / "videos" / slug / "published.json"
    if not slug or not sp.exists():
        print(f"ERROR no published.json for slug {slug!r}")
        return 1
    state, post = json.loads(sp.read_text()), json.loads((ROOT / "videos" / slug / "post.json").read_text())
    y = state.get("youtube", {})
    if not y.get("done") or post.get("approved") is not True:
        print("ERROR the video is not uploaded or not approved")
        return 1
    yt = yt or YouTube()
    yt.locked_me()
    yt.go_public(y["id"], post["youtube"])
    y["went_public"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    save(slug, state)
    print(f"{slug}: now public {y['url']}")
    return 0


def uploads():
    try:
        yt = YouTube()
    except NotSetUp as e:
        print(f"youtube: not set up ({e})")
        return 0
    me = yt.locked_me()
    rows = yt.list_uploads(me)
    for u in rows:
        print("\t".join(["UPLOAD", u["id"], u["when"], u["privacy"], u["duration"], u["title"]]))
    print(f"{len(rows)} videos")
    return 0


def stats():
    """One line per video with its public numbers, for the autopilot's review (ideas/AUTOMATION.md)."""
    try:
        yt = YouTube()
    except NotSetUp as e:
        print(f"youtube: not set up ({e})")
        return 0
    rows = yt.list_stats(yt.locked_me())
    for u in rows:
        print("\t".join(["STAT", u["id"], u["when"], u["privacy"], u["duration"], str(u["views"]), str(u["likes"]), str(u["comments"]), u["title"]]))
    print(f"{len(rows)} videos")
    return 0


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "run"
    fn = {"check": check, "run": run, "verify": verify, "uploads": uploads, "stats": stats, "golive": golive}.get(cmd)
    if not fn:
        sys.exit(__doc__)
    try:
        sys.exit(fn())
    except NotSetUp as e:
        print(f"youtube: not set up ({e})")
        sys.exit(0 if cmd != "run" else 1)
    except RuntimeError as e:
        print("ERROR", e)
        sys.exit(1)
