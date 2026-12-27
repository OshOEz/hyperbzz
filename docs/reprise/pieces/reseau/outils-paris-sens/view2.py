"""view2.py out.png x0,y0,side[,layer] ... : IGN map or photo with the trace (pink), landmarks (blue squares) and km ticks. No browser."""
import sys,json,math,struct,zlib; sys.path[:0]=['/data/Hyperbzz-reseau','/data/Hyperbzz-reseau/fabrique/bruts/tmp']
import urllib.request,os,hashlib
from fabrique.geometry import lambert93
from fabrique.line import resample
from fabrique import route
sys.argv,av=[sys.argv[0],'/dev/null'],sys.argv
F='/data/Hyperbzz-reseau/referentiel/lignes/paris-sens/'
src=open('/data/Hyperbzz-reseau/fabrique/bruts/tmp/png.py').read().split("P='referentiel")[0]
exec(src)
def tile(x0,y0,s,layer):
    global fetch
    p=f'/data/Hyperbzz-reseau/fabrique/bruts/tmp/ps/bg-{x0}-{y0}-{s}-{layer}.raw'
    if os.path.exists(p):
        d=open(p,'rb').read(); return [bytearray(d[i*3*N:(i+1)*3*N]) for i in range(N)]
    code=src.replace('GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2',{'plan':'GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2','photo':'ORTHOIMAGERY.ORTHOPHOTOS'}[layer]); g={}; exec(code,g)
    im=g['fetch'](x0,y0,s); open(p,'wb').write(b''.join(bytes(r) for r in im)); return im
line=resample(json.load(open(F+'trace.json'))['points'],50)
try: marks=[route.center(g) for _,g in route.found(json.load(open(F+'fils.json'))['landmarks'])]
except FileNotFoundError: marks=[]
rows=None
for a in av[2:]:
    v=a.split(','); x0,y0,s=map(int,v[:3]); im=tile(x0,y0,s,v[3] if len(v)>3 else 'plan')
    draw(im,[(p['x'],p['y']) for p in line],(230,0,126),x0,y0,s,1)
    for p in line:
        if p['s']%1000==0: draw(im,[(p['x'],p['y'])]*2,(0,0,0),x0,y0,s,4 if p['s']%5000 else 7)
    for m in marks: draw(im,[m,m],(0,80,255),x0,y0,s,5)
    rows=im if rows is None else [p+q for p,q in zip(rows,im)]
W=len(rows[0])//3;ch=lambda k,c:struct.pack('>I',len(c))+k+c+struct.pack('>I',zlib.crc32(k+c))
open(av[1],'wb').write(b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',W,N,8,2,0,0,0))+ch(b'IDAT',zlib.compress(b''.join(b'\0'+bytes(r) for r in rows)))+ch(b'IEND',b''))
