import re,json,sys,glob
sys.path.insert(0,'/home/claude/gen')
import importlib; nv=importlib.import_module('nouveaux') if False else None
from base import ic,I
P='/home/claude/canvas/project/'
exec(open('/home/claude/gen/nouveaux.py').read().split('# =====================================================================')[0])
c=json.load(open(P+'canvas.json'))
new=json.load(open('/tmp/new_boards.json'))
ROLE={}
for f,v in c['boards'].items():
    n=f[:-8]
    if f in new: continue
    if v['page']=='fondation': ROLE[f]='fondation'
    elif v['page']=='universite' and v['w']==1440: ROLE[f]='universite'
    elif v['page']=='intervenant' and v['w']==1440: ROLE[f]='intervenant'
MAP={'Sessions':'Agenda','Équipe et rôles':'Équipe et rôles'}
cnt=0
for f,role in ROLE.items():
    s=open(P+f).read()
    m=re.search(r'<div class="m-nav">.*?</div>',s,re.S)
    if not m: continue
    cur=re.search(r'aria-current="page"[^>]*>(?:<svg.*?</svg>)?([^<]+)',m.group(0),re.S)
    lab=cur.group(1).strip() if cur else ''
    if role=='fondation': lab=MAP.get(lab,lab)
    if role=='universite' and lab=='Sessions': lab='Sessions'
    s=s[:m.start()]+nav(role,lab)+s[m.end():]
    open(P+f,'w').write(s); cnt+=1
print('sidebars',cnt)
# bailleur bell
for f in glob.glob(P+'Bailleur*.dc.html'):
    s=open(f).read(); s=s.replace('href="NotifFondation.dc.html" class="m-bell"','href="BailleurDemandes.dc.html" class="m-bell"'); open(f,'w').write(s)
def rl(fn,a,b):
    s=open(P+fn).read()
    if a in s: s=s.replace(a,b); open(P+fn,'w').write(s)
    else: print('miss',fn,a)
import re as _r
s=open(P+'UnivAccueil.dc.html').read()
s=_r.sub(r'href="UnivPresence.dc.html"','href="UnivEmargement.dc.html"',s); s=s.replace('>Feuille de présence<','>Émargement<'); open(P+'UnivAccueil.dc.html','w').write(s)
s=open(P+'UnivQR.dc.html').read(); s=s.replace('href="UnivPresence.dc.html"','href="UnivEmargement.dc.html"'); open(P+'UnivQR.dc.html','w').write(s)
s=open(P+'IntSessions.dc.html').read(); s=s.replace('href="IntProposition.dc.html" class="m-btn m-btn--petit">Voir','href="IntSupport.dc.html" class="m-btn m-btn--petit">Préparer',1); open(P+'IntSessions.dc.html','w').write(s)
