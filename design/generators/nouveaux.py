import sys, json, re
sys.path.insert(0, '/home/claude/gen')
from base import ic, I, STAR, doc, av
P = '/home/claude/canvas/project/'
L = lambda p: p + '.dc.html'
SPARK = '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'
I['spark'] = SPARK
I['admin'] = '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>'
I['carte'] = '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'
I['entreprise'] = '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>'
I['upload'] = '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>'
I['copier'] = '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>'
I['envoyer'] = '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>'
I['etoile'] = I['eval']

MENUS = {
 'fondation': [('accueil','Accueil','Minimal'),('demandes','Demandes','Demandes',7),('sessions','Agenda','Sessions'),('interv','Intervenants','Intervenants',4),('univ','Universités','Universites'),('eval','Évaluations','Evaluations'),('impact','Impact','Impact'),('equipe','Équipe et rôles','Equipe'),('entreprise','Bailleurs','FondationBailleurs'),('admin','Administration','AdminUtilisateurs')],
 'universite': [('accueil','Accueil','UnivAccueil'),('demandes','Mes demandes','UnivDemandeDetail'),('sessions','Sessions','UnivLienSession'),('interv','Intervenants','UnivCatalogue'),('plus','Proposer un profil','ProposerIntervenant'),('eval','Évaluations','UnivBilan')],
 'intervenant': [('accueil','Accueil','IntAccueil'),('propo','Propositions','IntProposition',2),('sessions','Mes sessions','IntSessions'),('upload','Mes supports','IntSupport'),('profil','Mon profil','IntProfil')],
 'entreprise': [('accueil','Accueil','EntrepriseAccueil'),('interv','Collaborateurs','EntrepriseAccueil'),('plus','Proposer un profil','EntrepriseProposer'),('impact','Notre impact','EntrepriseAccueil')],
}
USERS = {'fondation':('AD','Awa Diop','Coordination'),'universite':('UG','Moussa Sarr','Université Gaston Berger'),'intervenant':('BD','Baïla Diallo','Tisseur de destin'),'entreprise':('FK','Fatou Kane','Teranga Digital (exemple)')}
NOTIF = {'fondation':('NotifFondation',5),'universite':('NotifUniv',3),'intervenant':('NotifInt',2),'entreprise':('NotifUniv',1)}
ASK = {'fondation':'AssistantFondation','universite':'AssistantUniv','intervenant':'AssistantUniv','entreprise':'AssistantUniv'}
HOME = {'fondation':'Minimal','universite':'UnivAccueil','intervenant':'IntAccueil','entreprise':'EntrepriseAccueil'}

def nav(role, active):
    out = []
    for it in MENUS[role]:
        k, lab, tgt = it[0], it[1], it[2]
        cnt = f'<i>{it[3]}</i>' if len(it) > 3 else ''
        cur = ' aria-current="page"' if lab == active else ''
        out.append(f'<a href="{L(tgt)}"{cur}>{ic(I[k])}{lab}{cnt}</a>')
    return '<div class="m-nav">\n' + '\n'.join(out) + '\n</div>'

def sidebar(role, active):
    ini, nom, sub = USERS[role]
    return f'''<nav class="m-side" aria-label="Menu principal">
<a href="{L(HOME[role])}" class="m-logo">{STAR()}Fondation M</a>
<div class="m-user"><span class="m-av m-av--i">{ini}</span><div><b>{nom}</b><span>{sub}</span></div></div>
{nav(role, active)}
<div class="m-bas"><a href="{L(ASK[role])}">{ic(I['aide'])}Aide</a><a href="{L('AdminParametres' if role=='fondation' else HOME[role])}">{ic(I['param'])}Paramètres</a><a href="{L('Connexion')}">{ic(I['sortie'])}Se déconnecter</a></div>
</nav>'''

def topbar(role):
    n, c = NOTIF[role]
    return (f'<div class="m-topbar"><a href="{L(ASK[role])}" class="m-ask">{ic(SPARK,16)}<span>Une question ? Demandez à l\'assistant</span><kbd>Ctrl K</kbd></a>'
            f'<a href="{L(n)}" class="m-bell" aria-label="Notifications, {c} non lues">{ic(I["cloche"],20)}<i>{c}</i></a></div>')

def head(eye, h1, sub='', actions=''):
    s = f'<p class="m-sous">{sub}</p>' if sub else ''
    a = f'<div class="m-btns">{actions}</div>' if actions else ''
    return f'<header class="m-head"><div><p class="m-eye">{eye}</p><h1 class="m-h1">{h1}</h1>{s}</div>{a}</header>'

def a(t, href, k='', small=False, icon=None):
    cls = 'm-btn' + (f' m-btn--{k}' if k else '') + (' m-btn--petit' if small else '')
    i = ic(I[icon], 16) if icon else ''
    return f'<a href="{L(href)}" class="{cls}">{i}{t}</a>'

B = {}
def desk(name, title, page, role, active, main, h=900, css=''):
    inner = f'<div class="m" style="min-height:{h}px">\n{sidebar(role, active)}\n<main class="m-main">\n{topbar(role)}\n{main}\n</main>\n</div>'
    B[name] = (title, doc(title, inner, 1440, h, css), h, 1440, page)

def mob(name, title, page, main, h=844, css=''):
    inner = f'<div class="e m" style="min-height:0;flex-wrap:nowrap;height:{h}px;padding:0;overflow:hidden">\n{main}\n</div>'
    B[name] = (title, doc(title, inner, 390, h, css), h, 390, page)

def champ(lab, inner, aide=''):
    s = f'<p class="m-aide">{aide}</p>' if aide else ''
    return f'<div class="m-champ"><label>{lab}</label>{inner}{s}</div>'
def inp(v='', t='text', n=''):
    nm = f' name="{n}"' if n else ''
    return f'<input class="m-in" type="{t}" value="{v}"{nm}>'
def sel(*o, n=''):
    nm = f' name="{n}"' if n else ''
    return f'<select class="m-in"{nm}>' + ''.join(f'<option>{x}</option>' for x in o) + '</select>'
def sw(lab, on=True, sub=''):
    s = f'<small style="display:block;color:var(--ink2);font-size:12px;font-weight:400">{sub}</small>' if sub else ''
    return f'<label class="m-switch"><span style="font-weight:600">{lab}{s}</span><input type="checkbox"{" checked" if on else ""}></label>'

# =====================================================================
# CARTE DE PROXIMITE (assignation)
MAPCSS = '''
.k-wrap{display:grid;grid-template-columns:440px 1fr;gap:20px;flex:1;min-height:0}
.k-list{display:flex;flex-direction:column;gap:12px;overflow:hidden}
.k-card{background:#fff;border-radius:16px;padding:16px 18px;display:grid;grid-template-columns:40px 1fr auto;gap:12px;align-items:start;border:1.5px solid transparent;box-shadow:0 1px 2px rgba(35,0,63,.05)}
.k-card[aria-current]{border-color:var(--ink)}
.k-card b{display:block;font-size:15px}
.k-card small{display:block;color:var(--ink2);font-size:12px;line-height:17px}
.k-n{width:28px;height:28px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font:800 13px "Schibsted Grotesk",sans-serif}
.k-card[aria-current] .k-n{background:var(--accent)}
.k-km{font:800 18px/20px "Schibsted Grotesk",sans-serif;text-align:right}
.k-km small{font:600 11px "Hanken Grotesk",sans-serif;color:var(--ink2)}
.k-map{position:relative;border-radius:20px;overflow:hidden;background:#efe9df;min-height:600px}
.k-map svg{position:absolute;inset:0;width:100%;height:100%}
.k-legend{position:absolute;left:16px;bottom:16px;background:#fff;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;font-size:12px;box-shadow:0 4px 16px rgba(35,0,63,.12)}
.k-legend span{display:flex;align-items:center;gap:8px}
.k-legend i{width:12px;height:12px;border-radius:50%;display:inline-block}
.k-tools{position:absolute;right:16px;top:16px;display:flex;flex-direction:column;gap:6px}
.k-tools button{width:38px;height:38px;border-radius:10px;border:0;background:#fff;font:700 18px "Hanken Grotesk",sans-serif;color:var(--ink);box-shadow:0 2px 8px rgba(35,0,63,.12);cursor:pointer}
.k-pop{position:absolute;left:58%;top:14%;background:#fff;border-radius:14px;padding:12px 14px;width:230px;box-shadow:0 8px 28px rgba(35,0,63,.2);font-size:13px;display:flex;flex-direction:column;gap:6px}
.k-pop b{font-size:14px}
'''
def mapsvg():
    pins = [(470,262,'1',True),(560,330,'2',False),(390,410,'3',False),(640,190,'4',False),(720,460,'5',False),(300,170,'6',False)]
    p = ''
    for x,y,n,cur in pins:
        col = '#c9400c' if cur else '#23003f'
        p += f'<g transform="translate({x} {y})"><circle r="17" fill="{col}" stroke="#fff" stroke-width="3"/><text y="5" text-anchor="middle" font-family="Schibsted Grotesk" font-weight="800" font-size="14" fill="#fff">{n}</text></g>'
    return f'''<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" aria-label="Carte des intervenants autour de l'Université Gaston Berger">
<rect width="900" height="640" fill="#efe9df"/>
<path d="M0 0 L170 0 C150 120 120 260 140 380 C160 500 120 580 100 640 L0 640Z" fill="#bcd6e6"/>
<path d="M170 0 C200 60 260 120 300 140 C380 180 420 230 470 250 C560 290 640 300 760 270 C820 255 870 230 900 220" fill="none" stroke="#9cc3db" stroke-width="16" stroke-linecap="round"/>
<path d="M0 300 L900 330 M260 0 L330 640 M520 0 L600 640 M0 520 L900 470 M700 0 L780 640" stroke="#fff" stroke-width="9"/>
<path d="M0 300 L900 330 M520 0 L600 640" stroke="#f2d49b" stroke-width="5"/>
<g fill="#ddd3c3"><rect x="300" y="210" width="90" height="60" rx="6"/><rect x="610" y="370" width="70" height="50" rx="6"/><rect x="200" y="420" width="60" height="44" rx="6"/></g>
<circle cx="470" cy="300" r="140" fill="#c9400c" fill-opacity=".06" stroke="#c9400c" stroke-opacity=".5" stroke-dasharray="6 6"/>
<circle cx="470" cy="300" r="270" fill="none" stroke="#23003f" stroke-opacity=".25" stroke-dasharray="6 6"/>
<text x="470" y="148" text-anchor="middle" font-family="Hanken Grotesk",sans-serif font-size="12" font-weight="700" fill="#c9400c">25 km</text>
<text x="470" y="22" text-anchor="middle" font-family="Hanken Grotesk",sans-serif font-size="12" font-weight="700" fill="#5b4a73">50 km</text>
<g font-family="Hanken Grotesk",sans-serif font-size="13" font-weight="700" fill="#5b4a73"><text x="306" y="200">Saint-Louis</text><text x="612" y="362">Rao</text><text x="196" y="410">Gandiol</text><text x="690" y="170">Ross Béthio</text><text x="760" y="500">Louga, 70 km</text></g>
<g transform="translate(470 300)"><rect x="-22" y="-22" width="44" height="44" rx="12" fill="#fffdb4" stroke="#23003f" stroke-width="3"/><path d="M-11 -2 L0 -9 L11 -2 L0 5Z M-6 1 v6 c3 3 9 3 12 0 v-6" fill="none" stroke="#23003f" stroke-width="2.4" stroke-linejoin="round"/></g>
<text x="470" y="345" text-anchor="middle" font-family="Hanken Grotesk",sans-serif font-size="13" font-weight="800" fill="#23003f">UGB, campus de Sanar</text>
{p}</svg>'''

cards = [('1','Baïla Diallo','Juriste en droit social, Saint-Louis','Droit · Insertion','Libre le 4 déc.','8',True),
         ('2','Mame Diarra Fall','Sage-femme, Rao','Santé','Libre le 4 déc.','14',False),
         ('3','Ousmane Sy','Pharmacien, Gandiol','Santé · Entrepreneuriat','À confirmer','19',False),
         ('4','Khady Ba','Pharmacienne d\'officine, Ross Béthio','Santé','Libre le 5 déc.','31',False),
         ('5','Cheikh Ndao','Médecin urgentiste, Louga','Santé','Libre le 4 déc.','70',False)]
lst = ''.join(f'<a href="{L("DemandeDetail")}" class="k-card"{" aria-current=true" if cur else ""}><span class="k-n">{n}</span><span><b>{nom}</b><small>{m}</small><small>{t} · {d}</small></span><span class="k-km">{km}<small> km</small></span></a>' for n,nom,m,t,d,km,cur in cards)
desk('DemandeProposer', 'Fondation : proposer un intervenant (carte)', 'fondation', 'fondation', 'Demandes',
 head('Trouver le bon fil', 'Les tisseurs les plus proches de l\'UGB', 'Demande 0142, métiers de la santé, 4 décembre à 15 h. Les profils sont triés par distance au campus, puis par thème.',
      a('Annuler','DemandeDetail') + a('Proposer Baïla Diallo','Demandes','accent')) +
 '<div class="m-toolbar"><div class="m-pills"><button aria-pressed="true">Santé</button><button>Insertion</button><button>Droit</button><button aria-pressed="true">Libre le 4 déc.</button></div>'
 '<label class="m-sel" style="flex-direction:row;align-items:center;gap:10px">Rayon<select><option>25 km</option><option>50 km</option><option>Tout le Sénégal</option><option>En ligne accepté</option></select></label></div>'
 f'<div class="k-wrap"><div class="k-list">{lst}<p class="m-note">5 profils dans un rayon de 70 km. 12 autres acceptent d\'intervenir en ligne.</p></div>'
 f'<div class="k-map">{mapsvg()}<div class="k-tools"><button aria-label="Zoom avant">+</button><button aria-label="Zoom arrière">−</button></div>'
 f'<div class="k-pop"><b>Baïla Diallo</b><span style="color:var(--ink2)">8 km du campus · 7 sessions données · 4,8 sur 5</span><a href="{L("IntervenantFiche")}" class="m-btn m-btn--petit" style="align-self:flex-start">Voir la fiche</a></div>'
 '<div class="k-legend"><span><i style="background:#fffdb4;border:2px solid #23003f;border-radius:4px"></i>Campus demandeur</span><span><i style="background:#c9400c"></i>Profil sélectionné</span><span><i style="background:#23003f"></i>Autres tisseurs disponibles</span></div></div></div>',
 h=980, css=MAPCSS)

# =====================================================================
# AGENDA (type Google Agenda)
AGCSS = '''
.g-wrap{display:grid;grid-template-columns:200px 1fr 300px;gap:18px;flex:1;min-height:0}
.g-side{display:flex;flex-direction:column;gap:18px}
.g-mini{background:#fff;border-radius:16px;padding:14px}
.g-mini table{width:100%;border-collapse:collapse;font-size:12px;text-align:center}
.g-mini th{color:var(--ink2);font-weight:600;padding:4px 0}
.g-mini td{padding:5px 0;border-radius:50%}
.g-mini td.o{color:#b8aec6}
.g-mini td.w{background:var(--tint);border-radius:0}
.g-mini td.t{background:var(--accent);color:#fff;font-weight:700;border-radius:50%}
.g-cals{background:#fff;border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:8px;font-size:13px}
.g-cals label{display:flex;align-items:center;gap:10px;font-weight:600}
.g-cals input{width:16px;height:16px;margin:0}
.g-bar{display:flex;align-items:center;gap:10px}
.g-bar h2{font:800 20px/26px "Schibsted Grotesk",sans-serif;margin-left:6px}
.g-seg{display:flex;background:#fff;border:1px solid #d6cfe0;border-radius:999px;padding:3px;margin-left:auto}
.g-seg button{height:32px;padding:0 14px;border:0;border-radius:999px;background:none;font:600 13px "Hanken Grotesk",sans-serif;color:var(--ink2);cursor:pointer}
.g-seg button[aria-pressed=true]{background:var(--ink);color:#fff}
.g-ico{width:36px;height:36px;border-radius:50%;border:1px solid #d6cfe0;background:#fff;display:grid;place-items:center;cursor:pointer}
.g-cal{background:#fff;border-radius:16px;overflow:hidden;display:flex;flex-direction:column}
.g-days{display:grid;grid-template-columns:56px repeat(6,1fr);border-bottom:1px solid var(--line)}
.g-days div{padding:10px 8px;font-size:12px;color:var(--ink2);font-weight:600;text-align:center;border-left:1px solid var(--line)}
.g-days div:first-child{border-left:0}
.g-days b{display:block;font:800 22px/26px "Schibsted Grotesk",sans-serif;color:var(--ink)}
.g-days .t b{background:var(--accent);color:#fff;border-radius:50%;width:36px;height:36px;line-height:36px;margin:2px auto 0}
.g-grid{position:relative;display:grid;grid-template-columns:56px repeat(6,1fr);height:572px}
.g-hours{display:flex;flex-direction:column}
.g-hours span{height:52px;font-size:11px;color:var(--ink2);text-align:right;padding-right:8px;transform:translateY(-7px)}
.g-col{position:relative;border-left:1px solid var(--line);background:repeating-linear-gradient(180deg,transparent 0 51px,var(--line) 51px 52px)}
.g-ev{position:absolute;left:4px;right:4px;border-radius:10px;padding:6px 8px;font-size:12px;line-height:15px;cursor:pointer;border:0;text-align:left;font-family:"Hanken Grotesk",sans-serif;overflow:hidden;border-left:4px solid}
.g-ev b{display:block;font-size:12.5px}
.g-ev:focus-visible{outline:3px solid var(--ink);outline-offset:1px}
.g-ev[aria-pressed=true]{box-shadow:0 0 0 2px var(--ink)}
.g-now{position:absolute;left:56px;right:0;top:250px;height:2px;background:var(--accent)}
.g-now::before{content:"";position:absolute;left:-5px;top:-4px;width:10px;height:10px;border-radius:50%;background:var(--accent)}
.g-dr{background:#fff;border-radius:16px;padding:20px;display:flex;flex-direction:column;gap:14px;box-shadow:0 8px 32px rgba(35,0,63,.12)}
.g-dr-h{display:flex;justify-content:space-between;align-items:center}
.g-dr .m-in{height:40px;font-size:13px}
.g-dr .m-champ label{font-size:12px}
.g-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
'''
COL = {'UGB':('#fbe9e1','#c9400c'),'UCAD':('#ece6f3','#23003f'),'UASZ':('#fff7c2','#a58a00'),'UADB':('#e5f4e4','#2e7d32'),'Fondation':('#e7f1fb','#1f5f99')}
EV = [(0,10,1.5,'Atelier CV et entretien','UASZ','Ousmane Sy','Amphi 2, Ziguinchor',60),
      (0,14,2,'Panel entrepreneuriat','UCAD','Mame Diarra Fall','Amphi Cheikh A. Diop',120),
      (1,9,1,'Point coordination','Fondation','Équipe Fondation','Visio',8),
      (2,15,2,'Droit et insertion','UGB','Baïla Diallo','Amphi A, Sanar',45),
      (3,10,2,'Orientation après la licence','UADB','Khady Ba','Salle 12, Bambey',80),
      (3,15,1.5,'Métiers de la santé','UGB','À confirmer','Amphi B, Sanar',150),
      (4,11,1,'Conférence numérique','UCAD','Cheikh Ndao','En ligne',200),
      (4,14,2,'Métiers de la santé','UGB','Mame Diarra Fall','Amphi B, Sanar',150),
      (5,10,2.5,'Journée des tisseurs','Fondation','12 intervenants','Dakar, siège',60)]
DAYS = [('Lun','30'),('Mar','1'),('Mer','2'),('Jeu','3'),('Ven','4'),('Sam','5')]
JS = "var d=this.dataset,p=document.getElementById('dr');Array.prototype.forEach.call(document.querySelectorAll('.g-ev'),function(e){e.setAttribute('aria-pressed','false')});this.setAttribute('aria-pressed','true');['t','u','i','j','h1','h2','l','n'].forEach(function(k){var f=p.querySelector('[name='+k+']');if(f)f.value=d[k]})"
def hh(x):
    h = int(x); m = int(round((x-h)*60)); return f'{h:02d}:{m:02d}'
cols = ''
for di in range(6):
    evs = ''
    for (d,s,dur,t,u,i,l,n) in EV:
        if d != di: continue
        bg, bd = COL[u]
        cur = 'true' if (t=='Droit et insertion') else 'false'
        evs += (f'<button class="g-ev" type="button" aria-pressed="{cur}" style="top:{(s-8)*52+2}px;height:{dur*52-4}px;background:{bg};border-color:{bd}" '
                f'data-t="{t}" data-u="{u}" data-i="{i}" data-j="{DAYS[d][0]} {DAYS[d][1]} déc." data-h1="{hh(s)}" data-h2="{hh(s+dur)}" data-l="{l}" data-n="{n}" onclick="{JS}">'
                f'<b>{t}</b>{hh(s)} à {hh(s+dur)} · {u}<br>{i}</button>')
    cols += f'<div class="g-col">{evs}</div>'
mini = '<table><tr>' + ''.join(f'<th>{x}</th>' for x in 'LMMJVSD') + '</tr>'
dd = [('30','o'),('',''),]
cells = ['o:30'] + [f':{i}' for i in range(1,32)] + ['o:1','o:2','o:3']
cells = ['o:30'] + [str(i) for i in range(1,32)]
rows = []
seq = [('30','o')] + [(str(i),'') for i in range(1,32)] + [(str(i),'o') for i in range(1,4)]
for r in range(5):
    tr = ''
    for c in range(7):
        v, cl = seq[r*7+c]
        if r == 0 and c < 6: cl = (cl + ' w').strip()
        if v == '2' and cl != 'o': cl = 't'
        tr += f'<td class="{cl}">{v}</td>'
    rows.append(f'<tr>{tr}</tr>')
mini += ''.join(rows) + '</table>'
desk('Sessions', 'Fondation : agenda des sessions', 'fondation', 'fondation', 'Agenda',
 head('L\'agenda des rencontres', 'Toutes les rencontres, au même endroit', 'Cliquez sur une session pour l\'ouvrir et la modifier.', a('Créer une session','SessionNouvelle','accent','plus')) +
 f'''<div class="g-wrap"><aside class="g-side"><div class="g-mini"><p style="font-weight:700;margin-bottom:8px">Décembre 2026</p>{mini}</div>
<div class="g-cals"><p class="m-lab">Universités</p>{''.join(f'<label><input type="checkbox" checked style="accent-color:{COL[u][1]}">{u}</label>' for u in ['UGB','UCAD','UASZ','UADB','Fondation'])}</div>
<div class="g-cals"><p class="m-lab">Statut</p><label><input type="checkbox" checked>Confirmées</label><label><input type="checkbox" checked>À confirmer</label><label><input type="checkbox">Annulées</label></div></aside>
<div style="display:flex;flex-direction:column;gap:12px;min-width:0"><div class="g-bar"><button class="m-btn" type="button">Aujourd'hui</button><span class="g-ico">{ic(I["retour"],16)}</span><span class="g-ico">{ic(I["fleche"],16)}</span><h2>30 novembre au 5 décembre 2026</h2>
<div class="g-seg"><button>Jour</button><button aria-pressed="true">Semaine</button><button>Mois</button></div></div>
<div class="g-cal"><div class="g-days"><div></div>{''.join(f'<div class="{"t" if n=="2" else ""}">{j}<b>{n}</b></div>' for j,n in DAYS)}</div>
<div class="g-grid"><div class="g-hours">{''.join(f'<span>{h} h</span>' for h in range(8,19))}</div>{cols}<div class="g-now" aria-hidden="true"></div></div></div></div>
<aside class="g-dr" id="dr" aria-label="Détail de la session"><div class="g-dr-h"><span class="m-st m-ok">Confirmée</span><span style="display:flex;gap:6px"><span class="g-ico">{ic(I["copier"],15)}</span><span class="g-ico">{ic(I["x"],15)}</span></span></div>
{champ("Titre", inp("Droit et insertion", n="t"))}
<div class="g-2">{champ("Université", sel("UGB","UCAD","UASZ","UADB","Fondation", n="u"))}{champ("Inscrits", inp("45","number", n="n"))}</div>
{champ("Intervenant", inp("Baïla Diallo", n="i"))}
<div class="g-2">{champ("Date", inp("Mer 2 déc.", n="j"))}{champ("Lieu", inp("Amphi A, Sanar", n="l"))}</div>
<div class="g-2">{champ("Début", inp("15:00","text", n="h1"))}{champ("Fin", inp("17:00","text", n="h2"))}</div>
<div class="m-fichier">{ic(I["fichier"],16)}<b>support-droit-social.pdf</b><span style="font-size:12px;color:var(--ink2)">Visible J-2</span></div>
<div class="m-fichier">{ic(I["lien"],16)}<b>Lien étudiants partagé</b><span style="font-size:12px;color:var(--ink2)">214 vues</span></div>
<div class="m-btns" style="margin-top:auto"><a href="{L("Sessions")}" class="m-btn m-btn--plein">Enregistrer</a><a href="{L("UnivEmargement")}" class="m-btn">Émargement</a><a href="{L("Sessions")}" class="m-btn" style="color:var(--accent)">Annuler la session</a></div></aside></div>''',
 h=980, css=AGCSS)

# =====================================================================
# CREATION DE SESSION (Fondation)
FCSS = '''
.f-wrap{display:grid;grid-template-columns:1fr 360px;gap:24px;align-items:start}
.f-sec{background:#fff;border-radius:16px;padding:22px 24px;display:flex;flex-direction:column;gap:16px}
.f-sec h2{font:800 18px/24px "Schibsted Grotesk",sans-serif}
.f-2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.f-3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}
.f-aside{display:flex;flex-direction:column;gap:16px;position:sticky;top:20px}
.f-prev{background:#23003f;color:#fff;border-radius:18px;padding:20px;display:flex;flex-direction:column;gap:10px}
.f-prev small{color:#fffdb4;font-weight:700}
.f-prev b{font:800 20px/24px "Schibsted Grotesk",sans-serif}
.f-prev p{color:#ddd4e8;font-size:13px}
'''
desk('SessionNouvelle', 'Fondation : créer une session', 'fondation', 'fondation', 'Agenda',
 head('Une nouvelle rencontre', 'Créer une session', 'Pour une demande d\'université, un événement de la Fondation ou une série de rencontres.', a('Annuler','Sessions') + a('Créer et prévenir les participants','Sessions','accent')) +
 f'''<div class="f-wrap"><div style="display:flex;flex-direction:column;gap:18px">
<section class="f-sec"><h2>L'essentiel</h2><div class="f-2">{champ("Titre de la session", inp("Métiers de la santé : par où commencer ?"))}{champ("Rattachée à", sel("Demande 0142, UGB","Événement de la Fondation","Aucune demande"))}</div>
<div class="f-3">{champ("Thème", sel("Santé","Numérique","Droit","Entrepreneuriat","Insertion"))}{champ("Format", sel("Rencontre en amphi","Atelier en petit groupe","Panel","En ligne"))}{champ("Répétition", sel("Une seule fois","Chaque semaine","Chaque mois"))}</div></section>
<section class="f-sec"><h2>Université et public</h2><div class="f-3">{champ("Université", sel("Université Gaston Berger","UCAD","UASZ","UADB"))}{champ("Promotion", inp("Licence 3, sciences de la santé"))}{champ("Places", inp("150","number"))}</div></section>
<section class="f-sec"><h2>Le tisseur de destin</h2><div class="f-2">{champ("Intervenant", sel("Mame Diarra Fall, sage-femme (14 km)","Baïla Diallo (8 km)","Ousmane Sy (19 km)"), "Triés par distance au campus.")}{champ("Co-intervenant (facultatif)", sel("Aucun","Khady Ba","Cheikh Ndao"))}</div>
<a href="{L("DemandeProposer")}" class="m-btn m-btn--petit" style="align-self:flex-start">{ic(I["carte"],14)}Voir les plus proches sur la carte</a></section>
<section class="f-sec"><h2>Date et lieu</h2><div class="f-3">{champ("Date", inp("Vendredi 4 décembre 2026"))}{champ("Début", inp("15:00"))}{champ("Fin", inp("17:00"))}</div><div class="f-2">{champ("Lieu", inp("Campus de Sanar, Saint-Louis"))}{champ("Salle", inp("Amphi B"))}</div></section>
<section class="f-sec"><h2>Pour les étudiants</h2>{sw("Créer un lien public de la session", True, "Le référent le partage avant le jour J. Détails, support et questions à l'avance.")}{sw("Autoriser le support de l'intervenant", True, "Visible deux jours avant la session.")}{sw("Inscription préalable des étudiants", True, "Pour comparer les inscrits et les présents.")}{sw("Émargement sur place par QR code", True, "Les chiffres de présence réels alimentent l'impact.")}</section>
</div>
<aside class="f-aside"><div class="f-prev"><small>Aperçu du lien étudiant</small><b>Métiers de la santé : par où commencer ?</b><p>Vendredi 4 décembre, 15 h, amphi B, campus de Sanar. Avec Mame Diarra Fall, sage-femme.</p><a href="{L("EtuSession")}" class="m-btn m-btn--petit" style="align-self:flex-start">Voir la page étudiant</a></div>
<div class="m-card" style="display:flex;flex-direction:column;gap:10px"><p class="m-lab">Qui sera prévenu</p><p>Moussa Sarr, référent UGB</p><p>Mame Diarra Fall, intervenante</p><p style="color:var(--ink2)">Les étudiants, quand le référent partage le lien.</p></div></aside></div>''',
 h=1240, css=FCSS)

# =====================================================================
# NOTIFICATIONS
NCSS = '''
.n-wrap{display:grid;grid-template-columns:1fr 340px;gap:24px;align-items:start}
.n-list{background:#fff;border-radius:16px;padding:8px 0}
.n-g{font-size:12px;font-weight:700;color:var(--ink2);padding:14px 22px 6px}
.n-it{display:grid;grid-template-columns:40px 1fr auto;gap:14px;padding:14px 22px;align-items:start;border-top:1px solid var(--line)}
.n-g+.n-it{border-top:0}
.n-it.u{background:#fdf7f3}
.n-ic{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--tint)}
.n-it p{font-size:14px;line-height:21px}
.n-it small{display:block;color:var(--ink2);font-size:12px;margin-top:2px}
.n-it .m-btn{margin-top:8px}
.n-dot{width:9px;height:9px;border-radius:50%;background:var(--accent);margin-top:6px}
'''
def notif_page(name, role, title, eye, h1, sub, groups):
    body = ''
    for g, items in groups:
        body += f'<p class="n-g">{g}</p>'
        for icn, txt, when, btn, href, unread in items:
            body += (f'<div class="n-it{" u" if unread else ""}"><span class="n-ic">{ic(I[icn],18)}</span><div><p>{txt}</p><small>{when}</small>'
                     f'{a(btn, href, small=True) if btn else ""}</div>{"<span class=n-dot aria-label=Non lue></span>" if unread else "<span></span>"}</div>')
    desk(name, title, 'fondation' if role=='fondation' else role, role, '',
     head(eye, h1, sub, '<button class="m-btn" type="button">Tout marquer comme lu</button>') +
     f'''<div class="m-pills"><button aria-pressed="true">Tout</button><button>Non lues</button><button>Demandes</button><button>Sessions</button><button>Avis</button><button>Comptes</button></div>
<div class="n-wrap"><div class="n-list">{body}</div>
<aside class="m-card" style="display:flex;flex-direction:column;gap:4px"><p class="m-lab" style="margin-bottom:6px">Comment être prévenu</p>{sw("Dans la plateforme", True)}{sw("Par e-mail", True)}{sw("Par SMS", False)}{sw("Par WhatsApp", True, "Rappels de session uniquement")}<hr class="m-sep" style="margin:10px 0"><p class="m-lab" style="margin-bottom:6px">Résumé</p>{sw("Un résumé chaque matin", True)}</aside></div>''',
     h=980, css=NCSS)

notif_page('NotifFondation','fondation','Fondation : notifications','Ce qui bouge dans le tissage','Vos notifications','5 nouvelles depuis votre dernière visite.',[
 ('Aujourd\'hui',[('demandes','<b>UGB</b> a envoyé une demande : métiers de la santé, 150 étudiants, 4 décembre.','Il y a 12 min · réponse attendue sous 48 h','Traiter la demande','DemandeDetail',True),
                 ('interv','L\'<b>UGB</b> propose un intervenant de son réseau : Dr Aminata Sow, médecin généraliste.','Il y a 1 h','Voir la proposition','IntervenantFiche',True),
                 ('check','<b>Baïla Diallo</b> a accepté la session du 2 décembre à l\'UGB.','Il y a 2 h',None,'',True),
                 ('groupe','Émargement clos à l\'UCAD : <b>112 présents</b> sur 120 inscrits.','Il y a 3 h','Voir le bilan','Evaluations',True)]),
 ('Cette semaine',[('eval','Nouvelle synthèse d\'avis disponible pour « Panel entrepreneuriat » : 4,7 sur 5.','Mardi','Lire les avis','Evaluations',True),
                   ('univ','L\'<b>Université Iba Der Thiam</b> attend la validation de son compte.','Lundi','Valider le compte','AdminUtilisateurs',False),
                   ('horloge','La demande 0139 de l\'UASZ dépasse 72 h sans réponse.','Lundi','Ouvrir la demande','DemandeDetail',False)])])
notif_page('NotifUniv','universite','Université : notifications','Ce qui vous concerne','Vos notifications','3 nouvelles depuis hier.',[
 ('Aujourd\'hui',[('check','La Fondation propose <b>Mame Diarra Fall</b>, sage-femme, pour votre demande du 4 décembre.','Il y a 20 min','Voir la proposition','UnivDemandeDetail',True),
                 ('fichier','Baïla Diallo a déposé un support pour la session du 2 décembre.','Il y a 2 h','Partager aux étudiants','UnivLienSession',True),
                 ('groupe','12 étudiants ont posé une question à l\'avance via le lien de session.','Il y a 4 h','Voir les questions','UnivLienSession',True)]),
 ('Cette semaine',[('eval','Le bilan de « Droit et insertion » est prêt : 41 présents, 4,6 sur 5.','Mardi','Ouvrir le bilan','UnivBilan',False),
                   ('interv','Votre proposition d\'intervenant, Dr Aminata Sow, a été validée.','Lundi',None,'',False)])])
notif_page('NotifInt','intervenant','Intervenant : notifications','Des nouvelles de vos rencontres','Vos notifications','2 nouvelles. Merci pour votre engagement.',[
 ('Aujourd\'hui',[('propo','L\'<b>UCAD</b> aimerait vous recevoir : droit du travail, 18 décembre, 10 h.','Il y a 30 min · réponse souhaitée sous 36 h','Répondre','IntProposition',True),
                 ('groupe','45 étudiants sont inscrits à votre session du 2 décembre, 9 ont posé une question.','Il y a 2 h','Préparer la session','IntSupport',True)]),
 ('Cette semaine',[('eval','Les étudiants vous ont donné 4,8 sur 5. « Il nous a parlé vrai. »','Mardi','Lire les avis','IntSessions',False),
                   ('cal','Rappel : votre session du 2 décembre est dans 5 jours.','Lundi',None,'',False)])])

# =====================================================================
# ADMINISTRATION
ADCSS = '''
.ad-t td,.ad-t th{font-size:13px}
.ad-sys{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.ad-sys .m-card{display:flex;flex-direction:column;gap:6px}
.ad-g{width:10px;height:10px;border-radius:50%;background:#2e7d32;display:inline-block;margin-right:6px}
.ad-2{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start}
.ad-sec{background:#fff;border-radius:16px;padding:22px 24px;display:flex;flex-direction:column;gap:14px}
.ad-sec h2{font:800 18px/24px "Schibsted Grotesk",sans-serif}
.ad-row{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:44px;border-top:1px solid var(--line)}
.ad-row:first-of-type{border-top:0}
'''
tabs = lambda cur: '<div class="m-tabs" role="tablist">' + ''.join(f'<a href="{L(h)}" style="display:inline-flex"><button role="tab" aria-selected="{"true" if t==cur else "false"}">{t}{(" <i>"+c+"</i>") if c else ""}</button></a>' for t,h,c in [("Utilisateurs","AdminUtilisateurs",""),("Validations","AdminUtilisateurs","6"),("Paramètres","AdminParametres",""),("Journal d'activité","AdminParametres","")]) + '</div>'
users = [('MS','Moussa Sarr','Référent université','UGB','Actif','Aujourd\'hui'),('BD','Baïla Diallo','Tisseur de destin','Indépendant','Actif','Hier'),
         ('FK','Fatou Kane','Entreprise','Teranga Digital','Actif','Hier'),('KB','Khady Ba','Tisseur de destin','Ross Béthio','En validation','Jamais'),
         ('AS','Dr Aminata Sow','Tisseur de destin','Proposée par l\'UGB','En validation','Jamais'),('UT','Ibou Thiam','Référent université','UIDT','En validation','Jamais'),
         ('BS','Binta Sall','Bailleur','Fonds Teranga','Invité','Jamais'),('AD','Awa Diop','Coordination','Fondation M','Actif','Maintenant')]
rows = ''.join(f'<tr><td><span class="m-who">{av(i,k)}<span>{n}<span class="m-sub">{s}</span></span></span></td><td>{r}</td><td><span class="m-st {"m-ok" if st=="Actif" else "m-alerte" if st=="En validation" else "m-doux"}">{st}</span></td><td>{d}</td><td>{a("Gérer","AdminUtilisateurs",small=True)}</td></tr>' for k,(i,n,r,s,st,d) in enumerate(users))
desk('AdminUtilisateurs','Fondation : administration, utilisateurs','fondation','fondation','Administration',
 head('Les coulisses de la plateforme','Administration','Comptes, rôles, validations et santé de la plateforme. Réservé aux administrateurs de la Fondation.', a('Exporter','AdminUtilisateurs',icon='dl') + a('Inviter un utilisateur','AdminUtilisateurs','accent','plus')) +
 tabs('Utilisateurs') +
 f'''<div class="ad-sys"><div class="m-card"><p class="m-lab">Comptes actifs</p><p class="m-big">186</p><p class="m-note">5 universités, 38 tisseurs, 3 entreprises</p></div><div class="m-card"><p class="m-lab">À valider</p><p class="m-big" style="color:var(--accent)">6</p><p class="m-note">Le plus ancien attend depuis 3 jours</p></div><div class="m-card"><p class="m-lab">Signalements</p><p class="m-big">0</p><p class="m-note">Aucun contenu signalé</p></div><div class="m-card"><p class="m-lab">État de la plateforme</p><p style="font-weight:700;margin-top:6px"><span class="ad-g"></span>Tout fonctionne</p><p class="m-note">E-mails, SMS et WhatsApp opérationnels</p></div></div>
<div class="m-card"><div class="m-toolbar" style="margin-bottom:12px"><label class="m-search">{ic(I["recherche"],16)}<input placeholder="Rechercher un nom, une structure"></label><div class="m-pills"><button aria-pressed="true">Tous les rôles</button><button>Universités</button><button>Tisseurs</button><button>Entreprises</button><button>Bailleurs</button><button>Fondation</button></div></div>
<div class="m-table-wrap"><table class="m-table ad-t"><thead><tr><th>Utilisateur</th><th>Rôle</th><th>Statut</th><th>Dernière connexion</th><th></th></tr></thead><tbody>{rows}</tbody></table></div>
<div class="m-pag"><span>8 sur 186</span><div><button class="m-btn m-btn--petit">Précédent</button><button class="m-btn m-btn--petit">Suivant</button></div></div></div>''',
 h=1100, css=ADCSS)

desk('AdminParametres','Fondation : administration, paramètres','fondation','fondation','Administration',
 head('Les coulisses de la plateforme','Administration','Les règles qui font tourner la plateforme. Chaque modification est tracée dans le journal.', a('Enregistrer','AdminParametres','accent')) +
 tabs('Paramètres') +
 f'''<div class="ad-2"><div style="display:flex;flex-direction:column;gap:20px">
<section class="ad-sec"><h2>Règles du programme</h2>{champ("Délai de réponse aux demandes", sel("72 heures","48 heures","5 jours"))}{champ("Seuil d'anonymat des avis", sel("5 réponses minimum","3 réponses","10 réponses"), "En dessous, la synthèse reste masquée.")}{champ("Rayon de recherche par défaut sur la carte", sel("25 km","50 km","100 km"))}{champ("Ouverture du support aux étudiants", sel("2 jours avant la session","La veille","Après la session"))}</section>
<section class="ad-sec"><h2>Référentiels</h2><div class="ad-row"><span><b>Thèmes</b><br><small style="color:var(--ink2)">Santé, Numérique, Droit, Entrepreneuriat, Insertion et 3 autres</small></span>{a("Modifier","AdminParametres",small=True)}</div><div class="ad-row"><span><b>Universités</b><br><small style="color:var(--ink2)">5 partenaires, 3 en attente</small></span>{a("Modifier","AdminParametres",small=True)}</div><div class="ad-row"><span><b>Chartes</b><br><small style="color:var(--ink2)">Tisseur, université, entreprise</small></span>{a("Modifier","AdminParametres",small=True)}</div></section></div>
<div style="display:flex;flex-direction:column;gap:20px">
<section class="ad-sec"><h2>Messages automatiques</h2><div class="ad-row"><span>Proposition envoyée à un intervenant</span>{a("Modifier","AdminParametres",small=True)}</div><div class="ad-row"><span>Rappel de session J-2</span>{a("Modifier","AdminParametres",small=True)}</div><div class="ad-row"><span>Lien d'évaluation aux étudiants</span>{a("Modifier","AdminParametres",small=True)}</div><div class="ad-row"><span>Remerciement après la session</span>{a("Modifier","AdminParametres",small=True)}</div></section>
<section class="ad-sec"><h2>Canaux et intégrations</h2>{sw("E-mail", True, "Expéditeur : contact@[domaine]")}{sw("SMS", True, "Rappels et codes de connexion")}{sw("WhatsApp", True, "Rappels de session")}{sw("Assistant de la plateforme", True, "Répond à partir des données de la plateforme")}</section>
<section class="ad-sec"><h2>Données personnelles</h2><div class="ad-row"><span>Exporter les données d'un utilisateur</span>{a("Exporter","AdminParametres",small=True)}</div><div class="ad-row"><span>Durée de conservation des émargements</span><b>3 ans</b></div></section></div></div>''',
 h=1180, css=ADCSS)

# =====================================================================
# ASSISTANT (chatbot)
ACSS = '''
.c-wrap{display:grid;grid-template-columns:260px 1fr;gap:20px;flex:1;min-height:0}
.c-hist{background:#fff;border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:4px;font-size:13px}
.c-hist a{padding:9px 10px;border-radius:10px;color:var(--ink2)}
.c-hist a[aria-current]{background:var(--tint);color:var(--ink);font-weight:600}
.c-main{background:#fff;border-radius:16px;display:flex;flex-direction:column;overflow:hidden}
.c-thread{flex:1;padding:24px 28px;display:flex;flex-direction:column;gap:18px;overflow:hidden}
.c-me{align-self:flex-end;background:var(--ink);color:#fff;border-radius:18px 18px 4px 18px;padding:12px 16px;max-width:520px}
.c-bot{display:grid;grid-template-columns:36px 1fr;gap:12px;max-width:720px}
.c-av{width:36px;height:36px;border-radius:50%;background:#fffdb4;display:grid;place-items:center;color:var(--accent)}
.c-msg{display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:22px}
.c-msg ul{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px}
.c-links{display:flex;flex-wrap:wrap;gap:8px}
.c-links a{display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 14px;border-radius:999px;background:var(--tint);font-weight:700;font-size:13px;color:var(--ink)}
.c-links a svg{color:var(--accent)}
.c-src{font-size:12px;color:var(--ink2)}
.c-sug{display:flex;flex-wrap:wrap;gap:8px;padding:0 28px 12px}
.c-sug button{height:34px;padding:0 14px;border-radius:999px;border:1px solid #d6cfe0;background:#fff;font:600 13px "Hanken Grotesk",sans-serif;color:var(--ink);cursor:pointer}
.c-in{display:flex;gap:10px;align-items:center;margin:0 20px 20px;padding:8px 8px 8px 18px;border:1.5px solid var(--ink);border-radius:999px}
.c-in input{flex:1;border:0;outline:0;font:500 15px "Hanken Grotesk",sans-serif;color:var(--ink);background:none}
.c-big{font:800 28px/32px "Schibsted Grotesk",sans-serif}
'''
def link(t, href): return f'<a href="{L(href)}">{ic(I["lien"],14)}{t}</a>'
def assistant(name, role, title, hist, convo, sugg):
    hs = ''.join(f'<a href="#"{" aria-current=true" if i==0 else ""}>{h}</a>' for i,h in enumerate(hist))
    th = ''
    for q, ans in convo:
        th += f'<div class="c-me">{q}</div><div class="c-bot"><span class="c-av">{ic(SPARK,18)}</span><div class="c-msg">{ans}</div></div>'
    sg = ''.join(f'<button type="button">{s}</button>' for s in sugg)
    desk(name, title, role if role!='fondation' else 'fondation', role, '',
     head('Votre assistant', 'Trouvez une information en une question', 'L\'assistant répond à partir des données de la plateforme et vous donne le lien vers la page concernée.') +
     f'<div class="c-wrap"><aside class="c-hist"><a href="#" class="m-btn m-btn--plein" style="justify-content:center;margin-bottom:10px;color:#fff">{ic(I["plus"],14)}Nouvelle question</a><p class="m-lab" style="padding:4px 10px">Récemment</p>{hs}</aside>'
     f'<section class="c-main"><div class="c-thread">{th}</div><div class="c-sug">{sg}</div><label class="c-in">{ic(SPARK,18)}<input placeholder="Posez votre question, par exemple : qui intervient vendredi ?"><button class="m-btn m-btn--accent" type="button">{ic(I["envoyer"],14)}Envoyer</button></label></section></div>',
     h=980, css=ACSS)

assistant('AssistantFondation','fondation','Fondation : assistant',
 ['Étudiants émargés à l\'UGB','Intervenants libres le 4 déc.','Demandes en retard','Note moyenne par thème'],
 [('Combien d\'étudiants ont été émargés à l\'UGB ce trimestre ?',
   '<p><span class="c-big">412 étudiants</span> émargés à l\'UGB depuis septembre, sur 470 inscrits, soit un taux de présence de 88 %.</p><ul><li>6 sessions, la plus suivie : « Droit et insertion », 41 présents sur 45.</li><li>Note moyenne des intervenants : 4,6 sur 5.</li></ul><div class="c-links">' + link('Ouvrir l\'impact de l\'UGB','Impact') + link('Voir les sessions de l\'UGB','Sessions') + '</div><p class="c-src">Source : émargements et avis, mis à jour il y a 5 minutes.</p>'),
  ('Quels intervenants sont libres près de Saint-Louis le 4 décembre ?',
   '<p>Trois tisseurs de destin sont disponibles à moins de 25 km du campus de Sanar :</p><ul><li><b>Baïla Diallo</b>, juriste, 8 km</li><li><b>Mame Diarra Fall</b>, sage-femme, 14 km</li><li><b>Ousmane Sy</b>, pharmacien, 19 km, à confirmer</li></ul><div class="c-links">' + link('Voir sur la carte','DemandeProposer') + link('Ouvrir la demande 0142','DemandeDetail') + '</div>')],
 ['Quelles demandes dépassent 72 h ?','Prochaine session de Baïla Diallo','Taux de présence par université','Qui n\'a pas encore déposé de support ?'])

assistant('AssistantUniv','universite','Université : assistant',
 ['Ma prochaine session','Partager le lien aux étudiants','Bilan de droit et insertion'],
 [('Quand a lieu ma prochaine session, et avec qui ?',
   '<p>Votre prochaine rencontre est <b>mercredi 2 décembre à 15 h</b>, amphi A du campus de Sanar, avec <b>Baïla Diallo</b>, juriste en droit social.</p><ul><li>45 étudiants inscrits via le lien de session.</li><li>Un support est déjà disponible pour les étudiants.</li></ul><div class="c-links">' + link('Ouvrir la session','UnivLienSession') + link('Lancer l\'émargement','UnivEmargement') + '</div>'),
  ('Comment proposer un intervenant de mon réseau ?',
   '<p>Depuis le menu <b>Proposer un intervenant</b>. Renseignez son métier, ses thèmes et son accord pour être contacté. La Fondation le rencontre puis vous prévient dès qu\'il est validé, en général sous une semaine.</p><div class="c-links">' + link('Proposer un intervenant','ProposerIntervenant') + '</div>')],
 ['Combien d\'étudiants étaient présents en novembre ?','Où en est ma demande du 4 décembre ?','Télécharger le bilan du trimestre'])

# =====================================================================
# PROPOSER UN INTERVENANT (université + entreprise)
PCSS = FCSS + '''
.p-tl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.p-tl li{position:relative;padding:0 0 18px 30px;font-size:14px}
.p-tl li::before{content:"";position:absolute;left:3px;top:4px;width:12px;height:12px;border-radius:50%;background:#fff;border:2px solid var(--ink)}
.p-tl li::after{content:"";position:absolute;left:8px;top:20px;bottom:0;width:2px;background:var(--line)}
.p-tl li:last-child::after{display:none}
.p-tl small{display:block;color:var(--ink2);font-size:12px}
'''
def proposer(name, role, title, eye, h1, sub, lien_opts, extra_note):
    desk(name, title, 'universite' if role=='universite' else 'entreprise', role, 'Proposer un profil',
     head(eye, h1, sub, a('Annuler', HOME[role]) + a('Envoyer à la Fondation', HOME[role], 'accent')) +
     f'''<div class="f-wrap"><div style="display:flex;flex-direction:column;gap:18px">
<section class="f-sec"><h2>Qui proposez-vous ?</h2><div class="f-2">{champ("Prénom et nom", inp("Dr Aminata Sow"))}{champ("Métier", inp("Médecin généraliste"))}</div><div class="f-2">{champ("E-mail", inp("aminata.sow@mail.com","email"))}{champ("Téléphone", inp("+221 77 000 00 00","tel"))}</div><div class="f-2">{champ("Ville", inp("Saint-Louis"))}{champ("Années d'expérience", sel("10 à 15 ans","5 à 10 ans","Plus de 15 ans"))}</div></section>
<section class="f-sec"><h2>Pourquoi cette personne ?</h2>{champ("Son lien avec vous", sel(*lien_opts))}<div class="m-champ"><label>Thèmes qu'elle peut aborder</label><div class="m-pills"><button aria-pressed="true">Santé</button><button>Numérique</button><button>Droit</button><button aria-pressed="true">Insertion</button><button>Entrepreneuriat</button></div></div>{champ("Ce qu'elle apporterait aux étudiants", '<textarea class="m-in">Ancienne étudiante de l\'UGB, elle a ouvert son cabinet à 30 ans. Son parcours parle aux étudiants en santé.</textarea>')}</section>
<section class="f-sec"><h2>Son accord</h2><label class="m-check" style="border:0"><input type="checkbox" checked><span>Cette personne a accepté d'être contactée par la Fondation M.</span></label><p class="m-aide">{extra_note}</p></section></div>
<aside class="f-aside"><div class="m-card" style="display:flex;flex-direction:column;gap:14px"><p class="m-lab">Ce qui se passe ensuite</p><ol class="p-tl"><li><b>La Fondation reçoit votre proposition</b><small>Aujourd'hui</small></li><li><b>Elle invite la personne à candidater</b><small>Un lien d'inscription simplifié, déjà prérempli</small></li><li><b>Échange et charte</b><small>Comme pour chaque tisseur de destin</small></li><li><b>Vous êtes prévenu</b><small>Dès que le profil est validé</small></li></ol></div>
<div class="m-card" style="display:flex;flex-direction:column;gap:8px"><p class="m-lab">Vos propositions</p><div class="m-ligne"><p class="m-n">Dr Aminata Sow</p><p class="m-s m-ok">Validée</p></div><div class="m-ligne"><p class="m-n">Ibrahima Gaye</p><p class="m-s m-doux">En échange</p></div></div></aside></div>''',
     h=1080, css=PCSS)
proposer('ProposerIntervenant','universite','Université : proposer un intervenant','Agrandir le tissage','Proposer un intervenant de votre réseau','Un ancien étudiant, un partenaire, un enseignant vacataire : vous connaissez des parcours qui inspireront vos étudiants.',
 ['Ancien étudiant de l\'université','Partenaire de l\'université','Enseignant vacataire','Autre'],'La Fondation valide chaque profil avant toute intervention, même lorsqu\'il est proposé par une université.')
proposer('EntrepriseProposer','entreprise','Entreprise : proposer un collaborateur','Mettre vos talents au service des jeunes','Proposer un collaborateur','Vos collaborateurs ont des métiers qui font rêver. Proposez ceux qui ont envie de transmettre.',
 ['Collaborateur volontaire','Programme d\'engagement de l\'entreprise','Alternant ou jeune diplômé','Autre'],'L\'intervention reste bénévole et se fait sur le temps convenu avec votre entreprise.')

ECSS = '''.e-hero{background:#23003f;color:#fff;border-radius:20px;padding:26px 28px;display:grid;grid-template-columns:1fr auto;gap:20px;align-items:center}
.e-hero p{color:#ddd4e8}'''
erows = ''.join(f'<tr><td><span class="m-who">{av(i,k)}<span>{n}<span class="m-sub">{m}</span></span></span></td><td>{t}</td><td><span class="m-st {c}">{s}</span></td><td>{ss}</td><td>{e}</td></tr>' for k,(i,n,m,t,s,c,ss,e) in enumerate([
 ('ID','Ibrahima Diop','Développeur','Numérique','Actif','m-ok','4','160'),('NS','Ndèye Sène','Cheffe de projet','Numérique, Insertion','Actif','m-ok','2','95'),
 ('MT','Mamadou Touré','Data analyste','Numérique','En validation','m-alerte','0','0'),('AF','Awa Faye','Responsable RH','Insertion','Proposé','m-doux','0','0')]))
desk('EntrepriseAccueil','Entreprise : accueil','entreprise','entreprise','Accueil',
 head('Bienvenue','Bonjour Fatou, merci de mettre vos talents au service des jeunes','Teranga Digital (exemple). Vos collaborateurs ont déjà inspiré 255 étudiants cette année.', a('Proposer un collaborateur','EntrepriseProposer','accent','plus')) +
 '<h2 class="m-sec-t">Ce que vos équipes ont semé<small>Chaque heure donnée ouvre une porte à un étudiant.</small></h2>'
 '<div class="m-kpis"><div class="m-card m-kpi2"><p class="m-lab">Collaborateurs engagés</p><p class="m-big">2</p><p class="m-evol">2 en cours de validation</p></div><div class="m-card m-kpi2"><p class="m-lab">Rencontres animées</p><p class="m-big">6</p><p class="m-evol">Dans 3 universités</p></div><div class="m-card m-kpi2"><p class="m-lab">Étudiants inspirés</p><p class="m-big">255</p><p class="m-evol">Émargés sur place</p></div><div class="m-card m-kpi2"><p class="m-lab">Heures données</p><p class="m-big">14 h</p><p class="m-evol">Note moyenne 4,7 sur 5</p></div></div>'
 f'<div class="m-card"><div class="m-hd"><p class="m-lab">Vos collaborateurs tisseurs de destin</p>{a("Proposer un collaborateur","EntrepriseProposer",small=True)}</div><div class="m-table-wrap"><table class="m-table"><thead><tr><th>Collaborateur</th><th>Thèmes</th><th>Statut</th><th>Sessions</th><th>Étudiants</th></tr></thead><tbody>{erows}</tbody></table></div></div>'
 f'<div class="e-hero"><div><b style="font:800 20px/26px Schibsted Grotesk,sans-serif">Un rapport à partager en interne</b><p>Le bilan de l\'engagement de vos équipes, prêt pour votre rapport RSE.</p></div>{a("Télécharger le bilan","EntrepriseAccueil","",False,"dl")}</div>',
 h=980, css=ECSS)

# =====================================================================
# EMARGEMENT (référent, desktop) + étudiant (mobile)
EMCSS = '''
.em-wrap{display:grid;grid-template-columns:420px 1fr;gap:24px;flex:1;min-height:0}
.em-qr{background:#23003f;color:#fff;border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:18px;align-items:center;text-align:center}
.em-qr .m-qr{width:260px;height:260px}
.em-code{font:800 34px/1 "Schibsted Grotesk",sans-serif;letter-spacing:.12em;background:rgba(255,255,255,.1);border-radius:14px;padding:12px 18px}
.em-count{display:flex;flex-direction:column;gap:10px}
.em-count b{font:800 64px/64px "Schibsted Grotesk",sans-serif}
.em-arr{display:flex;flex-direction:column}
'''
def qrsvg(s=220):
    import random
    random.seed(7)
    cells = ''
    n = 25; c = s/n
    for y in range(n):
        for x in range(n):
            corner = (x<7 and y<7) or (x>n-8 and y<7) or (x<7 and y>n-8)
            if corner: continue
            if random.random() < .48: cells += f'<rect x="{x*c:.1f}" y="{y*c:.1f}" width="{c:.1f}" height="{c:.1f}"/>'
    fin = ''
    for (ox,oy) in [(0,0),((n-7)*c,0),(0,(n-7)*c)]:
        fin += f'<rect x="{ox+c/2}" y="{oy+c/2}" width="{6*c}" height="{6*c}" fill="none" stroke="#23003f" stroke-width="{c}"/><rect x="{ox+2*c}" y="{oy+2*c}" width="{3*c}" height="{3*c}"/>'
    return f'<svg width="{s}" height="{s}" viewBox="0 0 {s} {s}" fill="#23003f" aria-label="QR code d\'émargement">{cells}{fin}</svg>'
arr = ''.join(f'<div class="m-ligne"><span class="m-av {["","m-av--t","m-av--j"][k%3]}">{i}</span><p class="m-n">{n}<span style="display:block;font-weight:400;font-size:12px;color:var(--ink2)">{num}</span></p><p class="m-t">{f}</p><p class="m-s m-ok">{t}</p></div>' for k,(i,n,num,f,t) in enumerate([
 ('AN','Awa Ndiaye','P31 2024 0142','Licence 3, droit','15:02'),('MF','Mamadou Fall','P31 2024 0198','Licence 3, droit','15:02'),('SD','Seynabou Diouf','P31 2024 0077','Licence 3, AES','15:01'),('IB','Ibrahima Ba','Saisi à la main','Licence 3, droit','15:00'),('FG','Fatou Gueye','P31 2024 0311','Licence 3, droit','14:58'),('OS','Omar Sow','P31 2024 0254','Licence 3, AES','14:57')]))
desk('UnivEmargement','Université : émargement sur place','universite','universite','Sessions',
 head('Le jour J','Émargement : droit et insertion','Mercredi 2 décembre, 15 h, amphi A. Les étudiants scannent le QR code ou saisissent le code à l\'entrée.', a('Ajouter un étudiant à la main','UnivEmargement','',False,'plus') + a('Clore l\'émargement','UnivBilan','accent')) +
 f'''<div class="em-wrap"><div class="em-qr"><p style="font-weight:700;color:#fffdb4">À projeter à l'entrée de la salle</p><div class="m-qr">{qrsvg()}</div><p>Ou saisir le code sur fondation-m.sn/emargement</p><p class="em-code">K7 4Q</p><p style="font-size:13px;color:#ddd4e8">Le code change toutes les 30 secondes pour éviter les émargements à distance.</p></div>
<div style="display:flex;flex-direction:column;gap:18px;min-width:0"><div class="m-kpis"><div class="m-card em-count"><p class="m-lab">Présents</p><b>41</b><div class="m-bar m-bar--a"><span style="width:91%"></span></div><p class="m-note">sur 45 inscrits, soit 91 %</p></div><div class="m-card em-count"><p class="m-lab">Sans inscription</p><b>3</b><p class="m-note">Venus sans s'inscrire, comptés à part</p></div><div class="m-card em-count"><p class="m-lab">Arrivées</p><b>+6</b><p class="m-note">dans les 5 dernières minutes</p></div></div>
<div class="m-card em-arr"><div class="m-hd"><p class="m-lab">Dernières arrivées, en direct</p><span class="m-st m-ok">Émargement ouvert</span></div>{arr}</div></div></div>''',
 h=980, css=EMCSS)

MCSS = '''
.x{display:flex;flex-direction:column;height:844px;background:#f7f5f2}
.x-top{background:#23003f;color:#fff;padding:22px 20px 26px;display:flex;flex-direction:column;gap:10px}
.x-top small{color:#fffdb4;font-weight:700;font-size:12px}
.x-top h1{font:800 24px/28px "Schibsted Grotesk",sans-serif;margin:0}
.x-top p{color:#ddd4e8;font-size:14px;line-height:20px;margin:0}
.x-body{flex:1;padding:20px;display:flex;flex-direction:column;gap:16px;overflow:hidden}
.x-body .m-in{height:48px;font-size:16px}
.x-btn{display:flex;align-items:center;justify-content:center;gap:8px;height:54px;border-radius:999px;background:#c9400c;color:#fff;font:700 16px "Hanken Grotesk",sans-serif;border:0;margin-top:auto}
.x-btn--w{background:#fff;color:#23003f;border:1.5px solid #23003f}
.x-ok{display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;padding-top:24px}
.x-ok i{width:84px;height:84px;border-radius:50%;background:#e9f4ea;display:grid;place-items:center;color:#2e7d32}
.x-ok h2{font:800 26px/30px "Schibsted Grotesk",sans-serif;margin:0}
.x-ok p{color:#5b4a73;margin:0}
.x-stars{display:flex;gap:8px}
.x-stars label{width:52px;height:52px;border-radius:14px;background:#fff;border:1px solid #d6cfe0;display:grid;place-items:center;cursor:pointer;color:#c9bfd6}
.x-stars label.on{background:#fffdb4;border-color:#c9400c;color:#c9400c}
.x-q{display:flex;flex-direction:column;gap:8px}
.x-q b{font-size:15px}
.x-q small{color:#5b4a73;font-size:12px}
.x-scale{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.x-scale span{height:44px;border-radius:12px;background:#fff;border:1px solid #d6cfe0;display:grid;place-items:center;font-weight:700}
.x-scale span.on{background:#23003f;color:#fff;border-color:#23003f}
.x-chips{display:flex;flex-wrap:wrap;gap:8px}
.x-chips span{height:36px;padding:0 14px;border-radius:999px;border:1px solid #d6cfe0;background:#fff;display:inline-flex;align-items:center;font-weight:600;font-size:13px}
.x-chips span.on{background:#23003f;color:#fff;border-color:#23003f}
.x-prog{display:flex;gap:6px}
.x-prog span{flex:1;height:4px;border-radius:4px;background:rgba(255,255,255,.25)}
.x-prog span.on{background:#fffdb4}
'''
mob('EtuEmargement','Étudiant : émargement (mobile)','etudiant',
 f'''<div class="x"><div class="x-top"><small>Émargement</small><h1>Droit et insertion</h1><p>Mercredi 2 décembre, 15 h, amphi A, avec Baïla Diallo.</p></div>
<div class="x-body"><p style="font-weight:600">Indique ta présence en 20 secondes. Ça nous aide à savoir combien de jeunes ont vraiment été touchés.</p>
<div class="m-champ"><label>Prénom et nom</label><input class="m-in" value="Awa Ndiaye"></div>
<div class="m-champ"><label>Numéro étudiant</label><input class="m-in" value="P31 2024 0142"><p class="m-aide">Il reste connu de ton université et de la Fondation seulement.</p></div>
<div class="m-champ"><label>Filière et année</label><select class="m-in"><option>Licence 3, droit</option></select></div>
<a href="{L("EtuEmargementOk")}" class="x-btn">Je suis présent</a></div></div>''', css=MCSS)
mob('EtuEmargementOk','Étudiant : présence confirmée (mobile)','etudiant',
 f'''<div class="x"><div class="x-top"><small>Émargement</small><h1>Droit et insertion</h1><p>Mercredi 2 décembre, 15 h, amphi A.</p></div>
<div class="x-body"><div class="x-ok"><i>{ic(I["check"],40)}</i><h2>C'est noté, Awa.</h2><p>Ta présence est enregistrée à 15 h 02. Profite bien de la rencontre.</p></div>
<div class="m-info" style="margin-top:12px">{ic(I["info"],20)}<div><b>À la fin de la session</b><p>Tu pourras noter l'intervenant et dire ce que tu as appris, en deux minutes.</p></div></div>
<a href="{L("Evaluation")}" class="x-btn x-btn--w">Voir le support de la session</a></div></div>''', css=MCSS)

# Evaluation (2 écrans)
stars = lambda n: '<div class="x-stars">' + ''.join(f'<label class="{"on" if i<n else ""}" aria-label="{i+1} sur 5">{ic(I["eval"],24)}</label>' for i in range(5)) + '</div>'
scale = lambda n: '<div class="x-scale">' + ''.join(f'<span class="{"on" if i+1==n else ""}">{i+1}</span>' for i in range(5)) + '</div>'
mob('Evaluation','Étudiant : noter l\'intervenant (mobile)','etudiant',
 f'''<div class="x"><div class="x-top"><div class="x-prog"><span class="on"></span><span></span></div><small>Ton avis, anonyme · 1 sur 2</small><h1>Comment était Baïla Diallo ?</h1><p>Droit et insertion, aujourd'hui. Personne ne saura qui a répondu.</p></div>
<div class="x-body"><div class="x-q"><b>Ta note pour l'intervenant</b>{stars(5)}</div>
<div class="x-q"><b>Ses explications étaient claires</b><small>1 : pas du tout · 5 : tout à fait</small>{scale(4)}</div>
<div class="x-q"><b>Il a répondu à tes questions</b>{scale(5)}</div>
<div class="x-q"><b>Tu le recommanderais à un ami ?</b><div class="x-chips"><span class="on">Oui, sans hésiter</span><span>Peut-être</span><span>Non</span></div></div>
<a href="{L("Evaluation2")}" class="x-btn">Continuer</a></div></div>''', css=MCSS)
mob('Evaluation2','Étudiant : ce que j\'ai appris (mobile)','etudiant',
 f'''<div class="x"><div class="x-top"><div class="x-prog"><span class="on"></span><span class="on"></span></div><small>Ton avis, anonyme · 2 sur 2</small><h1>Qu'est-ce que tu repars avec ?</h1><p>C'est la question la plus importante pour nous.</p></div>
<div class="x-body"><div class="x-q"><b>Avant la session, tu connaissais ce métier</b>{scale(2)}</div>
<div class="x-q"><b>Maintenant, tu le connais</b>{scale(4)}</div>
<div class="x-q"><b>Ce que tu as appris</b><div class="x-chips"><span class="on">Le quotidien du métier</span><span class="on">Les études pour y arriver</span><span>Les salaires</span><span class="on">Les débouchés</span><span>Un contact utile</span></div></div>
<div class="x-q"><b>Ta prochaine étape</b><div class="x-chips"><span>Chercher un stage</span><span class="on">Me renseigner sur un master</span><span>Rien pour l'instant</span></div></div>
<a href="{L("EtuMerci")}" class="x-btn">Envoyer mon avis</a></div></div>''', css=MCSS)

# Lien de session (référent desktop) + page étudiant mobile
LCSS = '''
.l-wrap{display:grid;grid-template-columns:1fr 390px;gap:24px;align-items:start}
.l-link{display:flex;align-items:center;gap:10px;background:#f7f5f2;border-radius:12px;padding:6px 6px 6px 14px;font-weight:600}
.l-link span{flex:1}
.l-share{display:flex;gap:10px;flex-wrap:wrap}
.l-phone{width:390px;height:780px;border-radius:36px;overflow:hidden;border:10px solid #23003f;background:#f7f5f2}
.l-q{display:flex;flex-direction:column;gap:2px;padding:10px 0;border-top:1px solid var(--line);font-size:14px}
.l-q:first-of-type{border-top:0}
.l-q small{color:var(--ink2);font-size:12px}
'''
etu_page = f'''<div class="x" style="height:760px"><div class="x-top"><small>Université Gaston Berger · Fondation M</small><h1>Droit et insertion : tes premiers contrats</h1><p>Mercredi 2 décembre, 15 h à 17 h, amphi A, campus de Sanar.</p></div>
<div class="x-body"><div style="display:flex;gap:12px;align-items:center;background:#fff;border-radius:16px;padding:14px"><span class="m-av m-av--l">BD</span><div><b>Baïla Diallo</b><p style="color:#5b4a73;font-size:13px;margin:0">Juriste en droit social, 12 ans d'expérience</p></div></div>
<div class="x-q"><b>Ce que tu vas découvrir</b><small>Comment lire un contrat, tes droits en stage, comment il a trouvé sa voie après un premier échec.</small></div>
<div class="m-fichier">{ic(I["fichier"],16)}<b>support-droit-social.pdf</b><span style="font-size:12px;color:#5b4a73">Disponible</span></div>
<div class="m-champ"><label>Une question à lui poser à l'avance ?</label><input class="m-in" value="Comment négocier son premier salaire ?"></div>
<a href="#" class="x-btn">Je participe</a><a href="#" style="text-align:center;font-weight:700;font-size:14px">Ajouter à mon agenda</a></div></div>'''
desk('UnivLienSession','Université : lien de la session pour les étudiants','universite','universite','Sessions',
 head('Avant le jour J','Partagez la session avec vos étudiants','Les étudiants découvrent l\'intervenant, téléchargent le support, posent leurs questions et s\'inscrivent.', a('Lancer l\'émargement','UnivEmargement','accent')) +
 f'''<div class="l-wrap"><div style="display:flex;flex-direction:column;gap:20px">
<div class="m-card" style="display:flex;flex-direction:column;gap:14px"><p class="m-lab">Le lien de la session</p><div class="l-link">{ic(I["lien"],16)}<span>fondation-m.sn/s/ugb-droit-2dec</span><button class="m-btn m-btn--plein" type="button">{ic(I["copier"],14)}Copier</button></div>
<div class="l-share"><a href="#" class="m-btn">WhatsApp</a><a href="#" class="m-btn">E-mail aux promotions</a><a href="#" class="m-btn">SMS</a><a href="{L("UnivQR")}" class="m-btn">{ic(I["qr"],14)}QR code à afficher</a></div></div>
<div class="m-kpis"><div class="m-card m-kpi2"><p class="m-lab">Vues</p><p class="m-big">214</p></div><div class="m-card m-kpi2"><p class="m-lab">Inscrits</p><p class="m-big">45</p><p class="m-evol">Places : 50</p></div><div class="m-card m-kpi2"><p class="m-lab">Questions à l'avance</p><p class="m-big">12</p><p class="m-evol">Transmises à l'intervenant</p></div></div>
<div class="m-card"><p class="m-lab" style="margin-bottom:6px">Les questions des étudiants</p><div class="l-q">Comment négocier son premier salaire ?<small>Posée 9 fois</small></div><div class="l-q">Peut-on travailler pendant un stage de fin d'études ?<small>Posée 4 fois</small></div><div class="l-q">Comment avez-vous rebondi après votre échec ?<small>Posée 3 fois</small></div></div></div>
<div><p class="m-lab" style="margin-bottom:10px">Ce que voient les étudiants</p><div class="l-phone">{etu_page}</div></div></div>''',
 h=1020, css=MCSS + LCSS)
mob('EtuSession','Étudiant : page de la session (mobile)','etudiant', etu_page.replace('height:760px','height:844px'), css=MCSS)

# Support intervenant
SCSS = '''
.s2-wrap{display:grid;grid-template-columns:1fr 360px;gap:24px;align-items:start}
.s2-drop{border:2px dashed #c9bfd6;border-radius:18px;padding:34px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;background:#fff}
.s2-drop i{width:56px;height:56px;border-radius:50%;background:var(--tint);display:grid;place-items:center;font-style:normal}
.s2-f{display:grid;grid-template-columns:40px 1fr auto;gap:12px;align-items:center;background:#fff;border-radius:14px;padding:14px 16px}
.s2-f i{width:40px;height:40px;border-radius:10px;background:#fbe9e1;display:grid;place-items:center;color:var(--accent);font-style:normal}
.s2-f small{display:block;color:var(--ink2);font-size:12px}
'''
desk('IntSupport','Intervenant : préparer la session et déposer un support','intervenant','intervenant','Mes supports',
 head('Préparer votre rencontre','Droit et insertion, mercredi 2 décembre','45 étudiants de l\'UGB vous attendent. Un support, même court, les aide à venir avec les bonnes questions.', a('Voir la page étudiant','EtuSession') + a('Enregistrer','IntSessions','accent')) +
 f'''<div class="s2-wrap"><div style="display:flex;flex-direction:column;gap:16px">
<div class="s2-drop"><i>{ic(I["upload"],24)}</i><b style="font-size:16px">Déposez votre support ici</b><p style="color:var(--ink2)">PDF, présentation ou image, 20 Mo maximum. Facultatif.</p><button class="m-btn m-btn--plein" type="button">Choisir un fichier</button></div>
<div class="s2-f"><i>{ic(I["fichier"],18)}</i><span><b>support-droit-social.pdf</b><small>2,4 Mo · déposé le 26 novembre</small></span><label class="m-sel" style="flex-direction:row;align-items:center;gap:8px">Visible<select><option>2 jours avant</option><option>Dès maintenant</option><option>Après la session</option></select></label></div>
<div class="s2-f"><i>{ic(I["lien"],18)}</i><span><b>Code du travail, articles clés</b><small>Lien externe</small></span><label class="m-sel" style="flex-direction:row;align-items:center;gap:8px">Visible<select><option>Après la session</option><option>Dès maintenant</option></select></label></div>
<div class="m-champ"><label>Un mot pour les étudiants avant la session</label><textarea class="m-in">Venez avec vos questions sur vos contrats de stage. Pas besoin de connaître le droit.</textarea></div></div>
<aside style="display:flex;flex-direction:column;gap:16px"><div class="m-card"><p class="m-lab" style="margin-bottom:6px">Leurs questions à l'avance</p><div class="m-ligne"><p class="m-n" style="font-weight:500">Comment négocier son premier salaire ?</p><p class="m-s m-doux">9 fois</p></div><div class="m-ligne"><p class="m-n" style="font-weight:500">Travailler pendant un stage ?</p><p class="m-s m-doux">4 fois</p></div><div class="m-ligne"><p class="m-n" style="font-weight:500">Rebondir après un échec ?</p><p class="m-s m-doux">3 fois</p></div></div>
<div class="m-card" style="display:flex;flex-direction:column;gap:8px"><p class="m-lab">Le jour J</p><p>Amphi A, campus de Sanar</p><p>Arrivée conseillée à 14 h 45</p><p style="color:var(--ink2)">Contact sur place : Moussa Sarr, via la Fondation</p></div></aside></div>''',
 h=980, css=SCSS)

# =====================================================================
# IMPACT (métriques + collecte)
IMCSS = '''
.im-g{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.im-g .m-card{display:flex;flex-direction:column;gap:6px}
.im-g small{font-size:12px;color:var(--ink2)}
.im-h{display:flex;align-items:baseline;gap:12px;margin-bottom:-6px}
.im-h h2{font:800 20px/26px "Schibsted Grotesk",sans-serif}
.im-h span{color:var(--ink2);font-size:14px}
.im-t td{font-size:13px;vertical-align:top}
.im-t td:first-child{font-weight:700;white-space:nowrap}
'''
def kp(lab, val, note, bar=None):
    b = f'<div class="m-bar m-bar--a"><span style="width:{bar}%"></span></div>' if bar else ''
    return f'<div class="m-card"><p class="m-lab">{lab}</p><p class="m-big">{val}</p>{b}<small>{note}</small></div>'
METR = [("Jeunes émargés","Étudiants réellement présents","Émargement QR ou code à l'entrée","Pendant la session","Référent"),
 ("Taux de présence","Émargés divisés par inscrits","Lien de session et émargement","Après la session","Calcul automatique"),
 ("Note de l'intervenant","Moyenne sur 5, anonyme","Évaluation mobile, écran 1","Fin de session","Étudiants"),
 ("Gain de connaissance","Écart entre « avant » et « maintenant » sur 5","Évaluation mobile, écran 2","Fin de session","Étudiants"),
 ("Prochaine étape définie","Part d'étudiants qui choisissent une action","Évaluation mobile, écran 2","Fin de session","Étudiants"),
 ("Recommandation","Part qui recommanderait la session","Évaluation mobile, écran 1","Fin de session","Étudiants"),
 ("Passage à l'action à 3 mois","Part ayant fait la démarche annoncée","SMS ou e-mail court, 3 questions","3 mois après","Étudiants volontaires"),
 ("Délai de traitement","Heures entre la demande et la proposition","Horodatage de la plateforme","En continu","Automatique"),
 ("Taux d'acceptation","Propositions acceptées par les intervenants","Réponses aux propositions","En continu","Automatique"),
 ("Fidélité des tisseurs","Intervenants revenus dans l'année","Historique des sessions","Chaque trimestre","Automatique"),
 ("Couverture","Universités et régions touchées","Adresses des campus","Chaque trimestre","Automatique"),
 ("Heures données","Temps bénévole cumulé","Durée des sessions","En continu","Automatique")]
mrows = ''.join(f'<tr><td>{a1}</td><td>{b1}</td><td>{c1}</td><td>{d1}</td><td>{e1}</td></tr>' for a1,b1,c1,d1,e1 in METR)
desk('Impact','Fondation : impact et indicateurs','fondation','fondation','Impact',
 head('Fil après fil','Voici l\'impact de notre travail sur la jeunesse','Douze indicateurs, regroupés en quatre questions. Chiffres d\'exemple, à remplacer par les données du pilote.',
      '<label class="m-sel" style="flex-direction:row;align-items:center;gap:8px">Période<select><option>Ce trimestre</option><option>Cette année</option></select></label>' + a('Télécharger le rapport','Impact','plein',False,'dl')) +
 '<div class="im-h"><h2>Combien de jeunes avons-nous touchés ?</h2><span>La portée</span></div>'
 '<div class="im-g">' + kp('Jeunes émargés','1 284','Présents réels, pas seulement inscrits') + kp('Taux de présence','87 %','1 284 présents sur 1 476 inscrits',87) + kp('Sessions','42','Dans 5 universités et 4 régions') + kp('Heures données','96 h','Par 38 tisseurs de destin') + '</div>'
 '<div class="im-h"><h2>Les rencontres ont-elles compté ?</h2><span>La qualité</span></div>'
 '<div class="im-g">' + kp('Note des intervenants','4,6 / 5','Sur 1 102 avis anonymes') + kp('Gain de connaissance','+1,8 pt','De 2,1 avant à 3,9 après, sur 5') + kp('Prochaine étape définie','72 %','Stage, filière ou contact choisi',72) + kp('Recommandation','91 %','Recommanderaient la session à un ami',91) + '</div>'
 '<div class="im-h"><h2>Le dispositif fonctionne-t-il bien ?</h2><span>Le fonctionnement et l\'effet durable</span></div>'
 '<div class="im-g">' + kp('Délai de traitement','41 h','Objectif : moins de 72 h') + kp('Taux d\'acceptation','78 %','Des propositions faites aux tisseurs',78) + kp('Fidélité des tisseurs','64 %','Sont revenus au moins une fois',64) + kp('Passage à l\'action à 3 mois','38 %','Sur 214 étudiants recontactés',38) + '</div>'
 f'<div class="m-card"><p class="m-lab" style="margin-bottom:10px">Comment nous collectons chaque indicateur</p><div class="m-table-wrap"><table class="m-table im-t"><thead><tr><th>Indicateur</th><th>Définition</th><th>Outil de collecte</th><th>Moment</th><th>Qui renseigne</th></tr></thead><tbody>{mrows}</tbody></table></div></div>',
 h=1700, css=IMCSS)

# =====================================================================
for n,(t,h,hh_,w,pg) in B.items():
    open(P+L(n),'w').write(h)
json.dump({L(n):(t,hh_,w,pg) for n,(t,h,hh_,w,pg) in B.items()}, open('/tmp/new_boards.json','w'), ensure_ascii=False)
json.dump({r:[(m[1],m[2]) for m in MENUS[r]] for r in MENUS}, open('/tmp/menus.json','w'), ensure_ascii=False)
print(len(B), list(B))
