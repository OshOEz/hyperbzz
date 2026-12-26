import json,os,struct,sys
for f in sys.argv[1:]:
    b=open(f,'rb').read(); n=struct.unpack_from('<I',b,12)[0]; j=json.loads(b[20:20+n]); a=j['accessors']
    p=[q for m in j['meshes'] for q in m['primitives']]
    tri=sum(a[q.get('indices',q['attributes']['POSITION'])]['count'] for q in p)//3
    print(os.path.basename(f), f'{len(b)/1000:.1f} Ko', tri,'triangles', sum(a[q['attributes']['POSITION']]['count'] for q in p),'sommets', len(j.get('materials',[])),'matériaux', len(p),'primitives', [(i.get('mimeType'),j['bufferViews'][i['bufferView']]['byteLength']) for i in j.get('images',[])], sorted({k for q in p for k in q['attributes']}), j.get('extensionsRequired',[]))
