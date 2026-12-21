import json,re,glob
def rd(p): return open(p,encoding='utf8').read()
def wr(p,s): open(p,'w',encoding='utf8').write(s)
def sub(path, pairs, n=1):
    s=rd(path)
    for a,b in pairs:
        assert s.count(a)>=1 and (n==0 or s.count(a)==n), (path, a[:70], s.count(a))
        s=s.replace(a,b)
    wr(path,s)
def ers(nr, paare):
    p=f'inhalt/zusatz/t{nr:02d}.mjs'; s=rd(p)
    neu=''.join(f'    [{json.dumps(a,ensure_ascii=False)}, {json.dumps(b,ensure_ascii=False)}],\n' for a,b in paare)
    if re.search(r'\n  ersetze: \[\n', s): s=s.replace('\n  ersetze: [\n','\n  ersetze: [\n'+neu,1)
    elif '  ersetze: [[' in s: s=s.replace('  ersetze: [[','  ersetze: [\n'+neu+'    [',1)
    else:
        assert 'export default {\n' in s, p
        s=s.replace('export default {\n','export default {\n  ersetze: [\n'+neu+'  ],\n',1)
    wr(p,s)
def kopf(nr, feld, a, b):
    p='inhalt/tuerchen-kopf.json'; d=json.loads(rd(p)); assert a in d[str(nr)][feld], (nr,feld,d[str(nr)][feld]); d[str(nr)][feld]=d[str(nr)][feld].replace(a,b); wr(p,json.dumps(d,ensure_ascii=False,indent=1))
