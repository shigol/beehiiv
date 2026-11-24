import subprocess,json,urllib.parse,time,sys,os,datetime
ids=sys.argv[1].split(","); outdir=sys.argv[2]
pool={}
for f in ["arctic.json","pp2.json","subs.json"]:
    for x in json.load(open(f)): pool[x["id"]]=x
def curl(u):
    for i in range(4):
        r=subprocess.run(["curl","-s","-m","90",u],capture_output=True,text=True).stdout
        try:
            j=json.loads(r)
            if j.get("data") is not None: return j["data"]
        except Exception: pass
        time.sleep(3)
    return None
os.makedirs(outdir,exist_ok=True)
for i in ids:
    p=pool.get(i)
    if not p:
        d=curl("https://arctic-shift.photon-reddit.com/api/posts/ids?ids="+i); p=d[0] if d else None
    cs=curl("https://arctic-shift.photon-reddit.com/api/comments/search?"+urllib.parse.urlencode({"link_id":i,"limit":100}))
    src="arctic-shift"
    if not cs:
        cs=curl("https://api.pullpush.io/reddit/search/comment/?"+urllib.parse.urlencode({"link_id":i,"size":100})) or []; src="pullpush"
    cs=sorted(cs,key=lambda c:c.get("created_utc",0))
    dt=lambda t: datetime.datetime.utcfromtimestamp(int(t)).strftime("%Y-%m-%d")
    now=datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC")
    L=[f"# Raw Reddit thread {i}\n",f"URL: https://www.reddit.com{p.get('permalink')}",f"Subreddit: r/{p['subreddit']}  Posted: {dt(p['created_utc'])}  Score: {p.get('score')}  Comments (at archive time): {p.get('num_comments')}",f"Fetched: {now} via public archive APIs (post: Arctic Shift/PullPush; comments: {src}, {len(cs)} archived). Verbatim archived text; scores are as archived, may lag Reddit.\n","---\n",f"## {p['title']}\n",f"u/{p.get('author')}:\n",(p.get('selftext') or '').strip(),"\n---\n## Comments\n"]
    for c in cs:
        if c.get("body") in ("[deleted]","[removed]"): continue
        L.append(f"**u/{c.get('author')}** ({dt(c['created_utc'])}, score {c.get('score')}, parent {c.get('parent_id')}, id {c.get('id')}):\n{c.get('body','').strip()}\n")
    open(f"{outdir}/{dt(p['created_utc'])}-{p['subreddit']}-{i}.md","w").write("\n".join(L))
    print(i,p['subreddit'],len(cs),src); time.sleep(1)
