import subprocess,json,urllib.parse,time,sys
def get(path,params):
    u="https://arctic-shift.photon-reddit.com/api/"+path+"?"+urllib.parse.urlencode(params)
    r=subprocess.run(["curl","-s","-m","90",u],capture_output=True,text=True).stdout
    try: return json.loads(r).get("data") or []
    except Exception: print("bad",r[:200],file=sys.stderr); return []
out={}
subs={"beehiiv":None,"Newsletters":"beehiiv","Substack":"beehiiv","Emailmarketing":"beehiiv","SideProject":"beehiiv","Entrepreneur":"beehiiv","Blogging":"beehiiv","juststart":"beehiiv","startups":"beehiiv","smallbusiness":"beehiiv","SaaS":"beehiiv","marketing":"beehiiv","writing":"beehiiv","freelanceWriters":"beehiiv","ConvertKit":None,"ghost":"beehiiv","sweatystartup":"beehiiv","content_marketing":"beehiiv","EntrepreneurRideAlong":"beehiiv","digital_marketing":"beehiiv"}
for sub,q in subs.items():
    after="2025-05-01"; n=0
    while True:
        p={"subreddit":sub,"after":after,"limit":100,"sort":"asc"}
        if q: p["query"]=q
        d=get("posts/search",p)
        if not d: break
        for s in d: out[s["id"]]={k:s.get(k) for k in ["id","subreddit","title","selftext","score","num_comments","created_utc","permalink","author","url"]}
        n+=len(d)
        if len(d)<100: break
        after=int(d[-1]["created_utc"])+1
        time.sleep(0.5)
    print(sub,n,file=sys.stderr)
json.dump(list(out.values()),open("arctic.json","w")); print(len(out))
