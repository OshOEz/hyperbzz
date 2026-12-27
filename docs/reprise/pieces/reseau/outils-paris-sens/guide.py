"""Private drawing of paris-sens: the guide (rivers of the IGN + waypoints read in IGN data) -> trace.json."""
import sys,os; sys.path[:0]=['/data/Hyperbzz-reseau/fabrique/bruts/tmp','/data/Hyperbzz-reseau']
from draw import *
from fabrique.geometry import lambert93
from corridor import runs
from fabrique.line import resample
OUT=os.environ.get('OUT','/data/Hyperbzz-reseau/referentiel/lignes/paris-sens/')
START=lambert93(2.34847,48.85346); SEINE="COURDEAU0000002000844903"; YONNE="COURDEAU0000002000827041"; LOING="COURDEAU0000002000827042"
ALMONT="COURDEAU0000002000826934"; CHATELET="COURDEAU0000002000827036"
SENS=(721011,6788660)
g=[]; marks={}
def here(name): marks[name]=g[-1][:2]
def w(s,*pts): g.extend((x,y,s) for x,y in pts)
def r(s,key,a,b): g.extend((x,y,s) for x,y in along(key if isinstance(key,list) else [key],a,b))
COURLON="COURDEAU0000002000822763"
# Paris: south of the cathedral over the small arm, then the river from one bank to the other
# south of the two cranes of the works, that the LiDAR saw 87 m high
w(20,START,(652190,6861655),(652190,6861620),(652203,6861592),(652228,6861570),(652268,6861540),(652316,6861517),(652400,6861485),(652500,6861435))
w(70,(652640,6861345),(652860,6861215),(653070,6861030),(653330,6860800),(653600,6860600),(653780,6860330),(653960,6860110),(654170,6859960),(654420,6859840),(654680,6859610),(654840,6859330),(654930,6859050),(655010,6858830))
r(90,SEINE,(655150,6858600),(656760,6852700))
w(80,(656690,6852300),(656650,6851900),(656760,6851550))
r(90,SEINE,(656960,6851300),(657300,6847000))
# the chain of old gravel pits, from Vigneux to Grigny
w(90,(657560,6846450),(657750,6846000),(657450,6845400),(656750,6845130),(656270,6844550),(656080,6843950),(655500,6843500),(655380,6842900),(655330,6842450),(654980,6842050),(654680,6841480),(654850,6840960),(655350,6840700),(655750,6840500),(656300,6840440),(656800,6840300),(657150,6839850),(657500,6839580),(658000,6839450))
r(100,SEINE,(658550,6838950),(662450,6834050))
w(110,(662700,6833550),(663050,6832950),(663750,6832450),(664600,6832400),(665350,6832150),(665900,6831500),(666500,6830900),(666850,6830300))
w(90,(666780,6829700),(666720,6829200),(666930,6828650),(667180,6828000),(667060,6827300),(666880,6826750),(667100,6826430),(667500,6826280))
r(110,SEINE,(667900,6826080),(671000,6823950))
w(100,(671700,6823850),(672300,6823950),(672800,6824250),(673150,6824750),(673650,6825200),(674200,6825480))
w(60,(674600,6825760),(674860,6826010),(675020,6826220))
r(90,ALMONT,(675200,6826300),(677900,6828300))
w(60,(678100,6828700),(678350,6829100),(678600,6829450),(678850,6829600),(678960,6829300),(679000,6828900),(679024,6828521))
w(120,(679200,6827900),(679500,6827480),(680200,6827300),(680950,6826900),(681400,6826150),(681560,6825300),(682150,6824750),(682560,6824100),(682330,6823250),(682600,6822450),(683100,6821900))
r(90,CHATELET,(683300,6821500),(681850,6820600))
r(110,SEINE,(682100,6820400),(681200,6815000))
w(80,(680950,6814500),(680600,6813850),(680230,6813380),(680480,6812700),(679950,6812400),(679450,6812000))
w(50,(679200,6811810),(678768,6811640),(678250,6811400),(677900,6811290),(677600,6811200))
w(90,(677380,6810850),(677480,6810250),(678050,6809700),(678650,6809050),(679000,6808350),(679050,6807600),(679450,6806900),(680150,6806600),(680850,6806850),(681500,6806700),(682000,6806100),(682350,6805250))
w(80,(682650,6804600),(683150,6804250),(683650,6804330))
r(100,LOING,(684000,6804850),(685362,6809723))
r(110,SEINE,(685362,6809723),(694700,6809200))
w(90,(695300,6809750),(695700,6810250),(696150,6810350),(696600,6810080))
w(60,(696889,6809803),(696950,6809550))
r(110,YONNE,(696860,6809200),(700500,6807200))
w(150,(701100,6806950),(701800,6806750))
r(150,YONNE,(702500,6806350),(707200,6806000))
r(100,COURLON,(707500,6805540),(711940,6803680))
r(200,YONNE,(712600,6803300),(715174,6798900))
r(100,YONNE,(715174,6798800),(716000,6797600))
w(90,(716350,6797300),(716850,6796950),(717150,6796500),(717150,6796000),(717350,6795450))
r(120,YONNE,(717500,6795000),(719650,6791550))
w(90,(719850,6791200),(720040,6790800),(720090,6790350),(720200,6789850))
w(70,(720370,6789400))
w(60,(720370,6788950),(720440,6788720),(720620,6788620),(720820,6788630),SENS)
def simple(q): return q
if __name__=="__main__":
    sm=[q[:2] for q in smooth(g)]; every=[3 if q[2]<=30 else 6 if q[2]<=70 else 11 for q in even(g,20)]
    for turn in range(400):
        n=len(sm); at=[0]
        while at[-1]+every[at[-1]]<n-1: at.append(at[-1]+every[at[-1]])
        if n-1-at[-1]<every[at[-1]]*.6: at.pop()
        at.append(n-1); p=[(*sm[i],0) for i in at]
        bad=[at[i] for t,i in turns(p) if t>27]
        if not bad: break
        near=[False]*n
        for i in bad:
            for j in range(max(1,i-2*every[i]),min(n-1,i+2*every[i]+1)): near[j]=True
        for _ in range(3): sm=[((sm[i-e][0]+sm[i][0]+sm[i+e][0])/3,(sm[i-e][1]+sm[i][1]+sm[i+e][1])/3) if near[i] and e<=i<n-e else sm[i] for i in range(n) for e in [max(1,every[i]//3)]]
    print("rounds",turn,"left",len(bad))
    pts=[[*inverse(x,y),None] for x,y,_ in p]
    pts[0]=[2.34847,48.85346,"Paris"]; nodes=json.load(open(OUT+'../noeuds.json'))
    pts[-1]=[*(nodes['sens']['point'] if 'sens' in nodes else inverse(*SENS)),"Sens"]
    for n,q in {"Melun":(674850,6826060),"Fontainebleau":(677900,6811290),"Moret-sur-Loing":(686500,6807900),"Montereau-Fault-Yonne":(696850,6808500),"Pont-sur-Yonne":(715174,6798588)}.items():
        pts[min(range(1,len(p)-1),key=lambda i:math.dist(p[i][:2],q))][2]=n
    os.makedirs(OUT,exist_ok=True)
    open(OUT+'trace.json','w').write('{ "id": "paris-sens", "version": 1, "points": [\n  '+",\n  ".join(json.dumps(q,ensure_ascii=False) for q in pts)+"\n] }\n")
    L=sum(math.dist(a[:2],b[:2]) for a,b in zip(p,p[1:]))
    print(f"{len(p)} points, {L/1000:.1f} km, x{L/math.dist(START,SENS):.3f}; sharp:",[(round(t),round(p[i][0]),round(p[i][1])) for t,i in turns(p) if t>27])
    taken=[]; line=resample(pts,50)
    for L,s in sorted(runs(line),reverse=True):
        if L<=1700: break
        if all(s+L<=b or s>=e for b,e in taken): taken.append((s,s+L)); q=line[int(s//50)]; print(f"  straight {L:.0f} m from km {s/1000:.2f} ({q['x']:.0f},{q['y']:.0f})")
