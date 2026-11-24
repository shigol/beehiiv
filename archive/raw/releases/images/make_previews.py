# make viewable previews: stills -> max 900px jpg; gifs -> 2x2 grid of frames (0,33,66,100%)
import sys,os,glob
from PIL import Image, ImageSequence
src=sys.argv[1]; out=sys.argv[2]
for f in sorted(glob.glob(src+'/*/*')):
    if f.endswith(('.json','.md')): continue
    rel=os.path.relpath(f,src); o=os.path.join(out,os.path.splitext(rel)[0]+'.jpg'); os.makedirs(os.path.dirname(o),exist_ok=True)
    try:
        im=Image.open(f); n=getattr(im,'n_frames',1)
        if n>1:
            fr=[]
            for k in [0,n//5,2*n//5,3*n//5,4*n//5,n-1]:
                im.seek(k); fr.append(im.convert('RGB').copy())
            w,h=fr[0].size; g=Image.new("RGB",(w*3,h*2),"white")
            for i,x in enumerate(fr): g.paste(x,((i%3)*w,(i//3)*h))
            im=g
        else: im=im.convert('RGB')
        im.thumbnail((1400,1400)); im.save(o,quality=70)
    except Exception as e: print('ERR',f,e)
