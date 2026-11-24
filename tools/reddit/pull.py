import subprocess,json,urllib.request,urllib.parse,time,sys
out={}
def get(params):
    u="https://api.pullpush.io/reddit/search/submission/?"+urllib.parse.urlencode(params)
    for i in range(3):
        try: return json.loads(subprocess.run(["curl","-s","-m","60",u],capture_output=True,text=True).stdout)["data"]
        except Exception as e: print("err",e,file=sys.stderr); time.sleep(5)
    return []
for q in ["beehiiv","beehiv"]:
  before=None
  for page in range(12):
    p={"q":q,"size":100,"sort":"desc","sort_type":"created_utc"}
    if before: p["before"]=before
    d=get(p)
    if not d: break
    for s in d: out[s["id"]]={k:s.get(k) for k in ["id","subreddit","title","selftext","score","num_comments","created_utc","permalink","author"]}
    before=d[-1]["created_utc"]; time.sleep(1)
    print(q,page,len(d),time.strftime("%Y-%m-%d",time.gmtime(before)),file=sys.stderr)
json.dump(list(out.values()),open("subs.json","w"))
print(len(out))
