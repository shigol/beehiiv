import sys, hashlib
BR={1:[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320],2:[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160]}
SR={3:[44100,48000,32000],2:[22050,24000,16000],0:[11025,12000,8000]}
def frames(path):
    d=open(path,'rb').read()
    i=0
    if d[:3]==b'ID3':
        sz=(d[6]<<21)|(d[7]<<14)|(d[8]<<7)|d[9]; i=10+sz
    out=[]
    n=len(d)
    while i+4<=n:
        if d[i]==0xFF and (d[i+1]&0xE0)==0xE0:
            ver=(d[i+1]>>3)&3; layer=(d[i+1]>>1)&3
            bri=d[i+2]>>4; sri=(d[i+2]>>2)&3; pad=(d[i+2]>>1)&1
            if ver!=1 and layer==1 and 0<bri<15 and sri<3:
                br=BR[1 if ver==3 else 2][bri]*1000; sr=SR[ver][sri]
                L=(144*br//sr if ver==3 else 72*br//sr)+pad
                spf=1152 if ver==3 else 576
                out.append((hashlib.md5(d[i+4:i+L]).digest()[:8], spf/sr, br))
                i+=L; continue
        i+=1
    return out
