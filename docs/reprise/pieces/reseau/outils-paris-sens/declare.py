import sys,json,math; sys.path[:0]=['/data/Hyperbzz-reseau/fabrique/bruts/tmp/ps','/data/Hyperbzz-reseau']
from marks import marks
from fabrique.ign import features
from fabrique.line import resample,closest,position
A=list(set(marks())); F='/data/Hyperbzz-reseau/referentiel/lignes/paris-sens/'
line=resample(json.load(open(F+'trace.json'))['points'],100)
def L(title,top,x,y,layer=None):
    c=[r for r in A if r[0]==top and math.dist(r[3:5],(x,y))<300 and (not layer or r[5]==layer)]; assert c,(title,top)
    r=min(c,key=lambda r:math.dist(r[3:5],(x,y))); return {"name":title,"layer":r[5],"key":r[6]},r
M=[("Cathédrale Notre-Dame de Paris","Cathédrale Notre-Dame",652296,6861636),
("Pont de la Tournelle","Pont de la Tournelle",652670,6861315),("Institut du monde arabe","Institut du Monde Arabe",652828,6861198),
("Pont d'Austerlitz","Pont d'Austerlitz",653473,6860730),("Pont de Bercy","Pont de Bercy",654149,6859986),
("Parc de Bercy","Parc de Bercy",654641,6859717),("Pont National","Pont National",654999,6858834),
("Passerelle d'Ivry-Charenton","Passerelle d'Ivry-Charenton",656461,6857689),
("Pont du Port-à-l'Anglais","Pont du Port à l'Anglais",657363,6855453),
("Église arménienne d'Alfortville","Église Apostolique Arménienne Saint-Paul et Saint-Pierre",657716,6854587),("Cathédrale Saint-Louis de Choisy","Cathédrale Saint-Louis-Saint-Nicolas",656451,6851899),
("Pont de Villeneuve-le-Roi","Pont de Villeneuve-le-Roi",659170,6847666),
("Fosse Montalbot, à Vigneux","Fosse Montalbot",657814,6845921),
("Fosse aux Carpes, à Draveil","la Fosse aux Carpes",655189,6842470),("Étang de la Justice, à Viry-Châtillon","Étang de la Justice",655073,6840856),
("Lac des Docks de Ris","le Lac des Docks de Ris",657266,6839682),
("Barrage d'Évry-Soisy","Barrage d'Évry-Soisy",659126,6838171),
("Cathédrale Saint-Spire de Corbeil","Cathédrale Saint-Spire",661864,6834760),
("Pavillon Royal, en forêt de Rougeau","Pavillon Royal",666644,6830635),("Pavillon Bouret","Pavillon Bouret",666922,6830048),
("Église de Seine-Port","Église Saint-Sulpice",666920,6828653),("Château de Sainte-Assise","Château de Sainte-Assise",666927,6826643),
("Abbaye du Lys","Abbaye du Lys",672835,6824287),
("Jardin romain de Melun","Jardin Romain",674649,6825745),("Collégiale Notre-Dame de Melun","Collégiale Notre-Dame",674917,6826188),("Pont de Maincy","Pont de Maincy",676367,6827812),
("Château de Vaux-le-Vicomte","Château de Vaux le Vicomte",678912,6829559),("Statue d'Hercule, au bout des jardins de Vaux","Statue de l'Hercule",679024,6828521),
("Église de Sivry-Courtry","Église Saint-Germain",681721,6825249),
("Église de Fontaine-le-Port","Église Saint-Martin",682148,6820730),("Château du Grand Barbeau","Château du Grand Barbeau",683342,6817992),
("Île du Berceau, à Samois","Île du Berceau",681890,6816508),
("Viaduc de Changis, à Avon","Viaduc de Changis",679704,6812425),
("Grand Canal de Fontainebleau","Grand Canal",678768,6811629),("Château de Fontainebleau","Château de Fontainebleau",677865,6811403),
("Mont Merle","Mont Merle",678603,6808707),("Haut-Mont","Haut Mont",681521,6806741),
("Table du Roi, à Sorques","Table du Roi",682242,6805148),
("Donjon de Moret","le Donjon",686593,6807847),("Église Notre-Dame de Moret","Église Notre-Dame de Moret",686531,6807976),
("Viaduc de Saint-Mammès","Viaduc de Saint-Mammès",685965,6808826),("Église de Saint-Mammès","Église Saint-Mammès",685787,6809851),
("Château de Tavers","Château de Tavers",691479,6808484),
("Point de vue de Surville","Point de Vue de Surville",695919,6810416),("Collégiale de Montereau","Collégiale Notre-Dame-et-Saint-Loup",696913,6809598),
("Église de Cannes-Écluse","Église Saint-Georges",698892,6807190),
("Église de Misy-sur-Yonne","Église Saint-Martin",706667,6806620),
("Église de Pont-sur-Yonne","Église Notre-Dame",715174,6798588),
("Château de Serbonnes",None,714960,6801909),("Viaduc de l'Yonne","Viaduc de l'Yonne",718947,6793082),("Ancienne abbaye Sainte-Colombe","Ancienne Abbaye Sainte-Colombe",720247,6790635),
("Pont Neuf de Sens","Pont Neuf",720374,6789405),("Église Saint-Maurice de Sens","Église Saint-Maurice",720477,6788634),
("Cathédrale Saint-Étienne de Sens","Cathédrale Saint-Étienne",721101,6788668)]
rows=[]
for m in M:
    d,r=L(*m); s=closest(line,r[3:5],0,line[-1]['s']); away=math.dist(r[3:5],position(line,s)); rows.append((s,away,d))
    if away>280 or '-v' in sys.argv: print(f"{s/1000:.1f} {m[0]} {away:.0f} m"+(" OUT" if away>300 else ""))
rows=[d for s,a,d in sorted(rows,key=lambda r:r[0]) if a<=300]
W=lambda n,k:{"name":n,"kind":"watercourse","layer":"cours_d_eau","key":"COURDEAU"+k}
def lake(n,top):
    c=features("BDTOPO_V3:plan_d_eau",f"cleabs='{top}'",f"route-{top}"); assert len(c)==1; return {"name":n,"kind":"lake","layer":"plan_d_eau","key":top}
key=lambda top,x,y:L(top,top,x,y,'plan_d_eau')[0]['key']
T=[W("la Seine","0000002000844903"),W("l'Almont","0000002000826934"),W("le ru du Châtelet","0000002000827036"),W("le Loing","0000002000827042"),W("l'Yonne","0000002000827041"),W("la dérivation de Courlon","0000002000822763"),
 lake("la Fosse Montalbot",key("Fosse Montalbot",657814,6845921)),lake("l'étang de la Justice",key("Étang de la Justice",655073,6840856)),lake("le Grand Canal de Fontainebleau",key("Grand Canal",678768,6811629))]
names={d['name'] for d in rows}
towns=[["Cathédrale Notre-Dame de Paris","Cathédrale Saint-Louis de Choisy"]]+[t for t in (["Point de vue de Surville","Collégiale de Montereau"],["Viaduc de Changis, à Avon","Château de Fontainebleau"],["Abbaye du Lys","Pont de Maincy"],["Pont Neuf de Sens","Cathédrale Saint-Étienne de Sens"]) if set(t)<=names]
J=lambda v:"[\n"+",\n".join(json.dumps(x,ensure_ascii=False) for x in v)+"\n]"
open(F+'fils.json','w').write('{"threads": '+J(T)+',\n"landmarks": '+J(rows)+',\n"towns": '+J(towns)+'}\n')
