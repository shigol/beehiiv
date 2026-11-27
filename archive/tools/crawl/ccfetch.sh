for p in 0 1 2 4 5 6 8 9 10 11 12 13 14 16 17 18 19; do
  for t in 1 2 3 4; do
    if curl -s -f -m 240 "https://index.commoncrawl.org/CC-MAIN-2026-47-index?url=*.beehiiv.com&output=json&fl=url&page=$p" -o cc_p$p.jsonl; then echo "ok $p"; break; else echo "fail $p try $t"; sleep $((t*10)); fi
  done
done
