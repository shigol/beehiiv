#!/bin/bash
# usage: feedtest.sh name feedurl [itemindex]
name=$1; feed=$2; idx=${3:-0}
D=/tmp/dai/$name; mkdir -p $D; cd $D
curl -sL -A "Mozilla/5.0" "$feed" -o feed.xml
U=$(python3 -c "
import re,html;x=open('feed.xml',errors='ignore').read();e=re.findall(r'<enclosure[^>]+url=\"([^\"]+)\"',x);print(html.unescape(e[$idx]) if e else '')")
echo "$name url: $U" > log.txt
UAS=("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15" "AppleCoreMedia/1.0.0.21A329 (iPhone; U; CPU OS 17_0 like Mac OS X; en_us)" "Spotify/8.8.0 Android/33 (SM-G991B)" "Overcast/3.0 (+http://overcast.fm/; iOS podcast app)")
for i in 0 1 2 3; do curl -sL -A "${UAS[$i]}" "$U" -o c$i.mp3 -w "copy $i %{size_download} %{http_code}\n" >> log.txt; done
md5sum c*.mp3 >> log.txt
python3 /tmp/claude-0/daitool/consensus.py c0.mp3 c1.mp3 c2.mp3 c3.mp3 >> log.txt 2>&1
