import json,subprocess,re,sys
def sil(f,th=-33,d=0.12):
    log=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af',f'silencedetect=noise={th}dB:d={d}','-f','null','-'],capture_output=True,text=True).stderr
    return list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)',log)],[float(x) for x in re.findall(r'silence_end: ([\d.]+)',log)]))
FIX={'Rangeros':'Ranger os','bumbuzinho,':'bumbumzinho,','vermi':'VermeFree','free,':None,'Ludi.':'LUDI.'}
def palavras(js):
    out=[]
    for seg in json.load(open(js)):
        for w in seg['words']:
            t=w['w']
            if t in FIX:
                t=FIX[t]
                if t is None:
                    out[-1]['e']=w['e']; out[-1]['w']='VermeFree,'; continue
            out.append({'w':t,'s':w['s'],'e':w['e']})
    return out
# corpo: segmentos mantidos
S=[s for s in sil('brutos/corpo.mp4') if s[1]-s[0]>=0.2]
keep=[];a=0.22
for s,e in S:
    if s<=0.3: a=max(a,e-0.05); continue
    keep.append((a,s+0.06)); a=e-0.06
keep.append((a,70.2)) if a<70.1 else None
corpo=palavras('corpo.json')
def var(nome,gancho,gfim,hook):
    segs=[('g',0.0,gfim)]+[('c',x,y) for x,y in keep]
    words=[];t0=0;mapa=[];usados=set()
    for k,(src,x,y) in enumerate(segs):
        mapa.append({'src':src,'a':x,'b':y,'t':t0})
        ws=palavras(gancho+'.json') if src=='g' else corpo
        for w in ws:
            if w['e']>x+0.03 and w['s']<y-0.03 and (src,w['s'],w['w']) not in usados:
                usados.add((src,w['s'],w['w']))
                words.append({'w':w['w'],'s':round(t0+max(w['s'],x)-x,3),'e':round(t0+min(w['e'],y)-x,3)})
        t0+=y-x
    json.dump({'nome':nome,'gancho':gancho,'hook':hook,'dur':round(t0,3),'segs':mapa,'words':words},open(f'plano-{nome}.json','w'),ensure_ascii=False,indent=1)
    print(nome,round(t0,2),'s',len(segs),'cortes')
var('A','ganchoA',3.52,'Seu filho <b>range os dentes</b> enquanto dorme?')
var('B','ganchoB',7.6,'Seu filho <b>coça o bumbum</b> à noite e acorda irritado?')
