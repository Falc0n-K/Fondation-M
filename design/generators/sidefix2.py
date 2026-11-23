import re,json,glob
exec(open('/home/claude/gen/nouveaux.py').read().split('# =====================================================================')[0])
I['alerte'] = '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.01"/>'
I['rapport'] = '<path d="M14 3H6v18h12V7zM14 3v4h4"/><path d="M9 17v-3M12 17v-6M15 17v-4"/>'
MENUS['fondation'] = [('accueil','Accueil','Minimal'),('demandes','Demandes','Demandes',7),('sessions','Agenda','Sessions'),('alerte','Alertes','Alertes',3),('interv','Intervenants','Intervenants',4),('univ','Établissements','Universites'),('eval','Évaluations','Evaluations'),('impact','Impact','Impact'),('rapport','Rapports','RapportGenerer'),('equipe','Équipe et rôles','Equipe'),('entreprise','Bailleurs','FondationBailleurs'),('admin','Administration','AdminUtilisateurs')]
c=json.load(open(P+'canvas.json'))
n=0
for f,v in c['boards'].items():
    if v['page']!='fondation' or v['w']!=1440: continue
    s=open(P+f).read()
    m=re.search(r'<div class="m-nav">.*?</div>',s,re.S)
    if not m: continue
    cur=re.search(r'aria-current="page"[^>]*>(?:<svg.*?</svg>)?([^<]+)',m.group(0),re.S)
    lab=cur.group(1).strip() if cur else ''
    lab={'Universités':'Établissements'}.get(lab,lab)
    s=s[:m.start()]+nav('fondation',lab)+s[m.end():]
    open(P+f,'w').write(s); n+=1
print('fondation sidebars',n)
def patch(fn,a,b):
    s=open(P+fn).read()
    if a not in s: print('MISS',fn,a[:60]); return
    open(P+fn,'w').write(s.replace(a,b,1))
for fn in ['AdminUtilisateurs.dc.html','AdminParametres.dc.html']:
    s=open(P+fn).read()
    s=s.replace('<a href="AdminUtilisateurs.dc.html" style="display:inline-flex"><button role="tab" aria-selected="false">Validations','<a href="AdminValidations.dc.html" style="display:inline-flex"><button role="tab" aria-selected="false">Validations')
    open(P+fn,'w').write(s)
patch('Sessions.dc.html','<a href="Sessionouvelle','')
s=open(P+'Sessions.dc.html').read()
s=re.sub(r'(<div class="m-btns">)(<a href="SessionNouvelle\.dc\.html")',r'\1<a href="Alertes.dc.html" class="m-btn" style="color:var(--accent);border-color:#f2c4ae">'+ic(I['alerte'],16)+r'3 alertes</a>\2',s,1)
open(P+'Sessions.dc.html','w').write(s)
s=open(P+'Universites.dc.html').read()
s=re.sub(r'<(a|button)([^>]*)class="m-btn m-btn--accent"([^>]*)>(.*?)Ajouter une université</\1>',lambda m:f'<a href="InviterEcole.dc.html" class="m-btn m-btn--accent">{ic(I["plus"],16)}Inviter un établissement</a>',s,1)
s=s.replace('<p class="m-eye">Nos universités partenaires</p><h1 class="m-h1">Les campus où se tissent les destins</h1>','<p class="m-eye">Nos établissements partenaires</p><h1 class="m-h1">Les campus et les écoles où se tissent les destins</h1>')
open(P+'Universites.dc.html','w').write(s)
# Impact : répartition
rep='''<div class="im-h"><h2>Où le tissage a-t-il lieu ?</h2><span>La répartition par établissement et par secteur</span></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px"><div class="m-card" style="display:flex;flex-direction:column;gap:10px"><p class="m-lab">Jeunes accompagnés par établissement</p>'''+''.join(f'<div class="m-hbar" style="grid-template-columns:170px 1fr 48px"><span>{e}</span><div class="m-bar"><span style="width:{p}%"></span></div><b>{v}</b></div>' for e,p,v in [("UCAD",100,"412"),("UGB",90,"371"),("Lycée [exemple]",52,"212"),("UADB",38,"156"),("UASZ",33,"133")])+'''</div>
<div class="m-card" style="display:flex;flex-direction:column;gap:10px"><p class="m-lab">Rencontres par secteur des intervenants</p>'''+''.join(f'<div class="m-hbar" style="grid-template-columns:170px 1fr 48px"><span>{e}</span><div class="m-bar m-bar--a"><span style="width:{p}%"></span></div><b>{v}</b></div>' for e,p,v in [("Santé",100,"14"),("Numérique",71,"10"),("Juridique",50,"7"),("Insertion et RH",43,"6"),("Arts et culture",21,"3")])+'''</div></div>
<div class="m-card"><p class="m-lab" style="margin-bottom:10px">Comment nous collectons chaque indicateur</p>'''
patch('Impact.dc.html','<div class="m-card"><p class="m-lab" style="margin-bottom:10px">Comment nous collectons chaque indicateur</p>',rep)
# IntervenantFiche secteur
s=open(P+'IntervenantFiche.dc.html').read()
s=re.sub(r'(<p class="m-lab"[^>]*>Thèmes proposés</p>)',r'<p class="m-lab">Secteur d\'activité</p><div class="m-tags" style="margin-bottom:12px"><span class="m-tag">Santé, officine indépendante</span></div>\1',s,1)
open(P+'IntervenantFiche.dc.html','w').write(s)
print('secteur' , "Secteur d'activité" in s)
