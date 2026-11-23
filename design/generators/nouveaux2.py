import json
exec(open('/home/claude/gen/nouveaux.py').read().split('# =====================================================================')[0])
B = {}
def desk(name, title, page, role, active, main, h=900, css=''):
    inner = f'<div class="m" style="min-height:{h}px">\n{sidebar(role, active)}\n<main class="m-main">\n{topbar(role)}\n{main}\n</main>\n</div>'
    B[name] = (title, doc(title, inner, 1440, h, css), h, 1440, page)
def mob(name, title, page, main, h=844, css=''):
    inner = f'<div class="e m" style="min-height:0;flex-wrap:nowrap;height:{h}px;padding:0;overflow:hidden">\n{main}\n</div>'
    B[name] = (title, doc(title, inner, 390, h, css), h, 390, page)
U = lambda k: '/_blob/' + {'mer2':'19c0df6b89b274acaed9e23796af8680','mer1':'c1890c11b9af442a5ee04d02cc405413','etu_coach':'28806f12586017a598a8182aa6a7f22d','portrait':'71cd74f666a95b3b5b569b5fc6603f46','baila':'97bb7ccab2c1e71a6949b7b5495a78ed'}[k]
I['partage'] = '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>'

# ---------------- PARTAGER SON IMPACT (intervenant)
SHCSS = '''
.sh-wrap{display:grid;grid-template-columns:1fr 520px;gap:28px;align-items:start}
.sh-col{display:flex;flex-direction:column;gap:18px}
.sh-tpl{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.sh-tpl label{background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px;cursor:pointer}
.sh-tpl label:has(input:checked){border-color:var(--ink);background:var(--tint)}
.sh-tpl input{position:absolute;opacity:0}
.sh-tpl i{height:74px;border-radius:10px;display:block}
.sh-tpl b{font-size:13px}
.sh-tpl small{font-size:12px;color:var(--ink2)}
.sh-fmt{display:flex;gap:8px}
.sh-post{width:520px;height:520px;border-radius:20px;position:relative;overflow:hidden;color:#fff;background:#23003f center/cover no-repeat;display:flex;flex-direction:column;justify-content:space-between;padding:34px;box-shadow:0 12px 40px rgba(35,0,63,.25)}
.sh-post::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,0,36,.35) 0%,rgba(20,0,36,.15) 35%,rgba(20,0,36,.9) 100%)}
.sh-post>*{position:relative}
.sh-top{display:flex;justify-content:space-between;align-items:center;font:800 16px "Schibsted Grotesk",sans-serif}
.sh-top span{font:700 12px "Hanken Grotesk",sans-serif;background:#fffdb4;color:#23003f;border-radius:999px;padding:6px 12px}
.sh-big{font:800 92px/88px "Schibsted Grotesk",sans-serif;letter-spacing:-.02em}
.sh-lab{font:800 24px/28px "Schibsted Grotesk",sans-serif}
.sh-row{display:flex;gap:22px;font-size:15px;color:#f1ecf6;margin-top:12px}
.sh-row b{display:block;font:800 26px/28px "Schibsted Grotesk",sans-serif;color:#fff}
.sh-who{display:flex;align-items:center;gap:12px;border-top:1px solid rgba(255,255,255,.3);padding-top:14px;margin-top:16px}
.sh-who em{font-style:normal;font-weight:700;color:#fffdb4;margin-left:auto;font-size:13px}
.sh-act{display:flex;gap:10px;flex-wrap:wrap}
'''
desk('IntPartager','Intervenant : partager mon impact','intervenant','intervenant','Accueil',
 head('Inspirez d\'autres tisseurs','Partagez votre impact sur les réseaux','Un visuel prêt à publier avec vos chiffres, et un texte que vous pouvez modifier. Aucun nom d\'étudiant n\'apparaît.', a('Retour à l\'accueil','IntAccueil')) +
 f'''<div class="sh-wrap"><div class="sh-col">
<div class="m-card" style="display:flex;flex-direction:column;gap:12px"><p class="m-lab">1. Choisissez un modèle</p><div class="sh-tpl">
<label><input type="radio" name="t" checked><i style="background:linear-gradient(160deg,#23003f,#c9400c)"></i><b>Mes chiffres</b><small>Jeunes inspirés, rencontres, note</small></label>
<label><input type="radio" name="t"><i style="background:linear-gradient(160deg,#c9400c,#fffdb4)"></i><b>Une parole d'étudiant</b><small>Un avis anonyme, avec accord</small></label>
<label><input type="radio" name="t"><i style="background:linear-gradient(160deg,#f7f5f2,#bcacce)"></i><b>Merci</b><small>Remercier l'université et la Fondation</small></label></div></div>
<div class="m-card" style="display:flex;flex-direction:column;gap:12px"><p class="m-lab">2. Le format</p><div class="m-pills"><button aria-pressed="true">Carré · LinkedIn, Instagram, Facebook</button><button>Story · 9:16</button><button>Statut WhatsApp</button></div>
<div class="m-pills"><button aria-pressed="true">Cette année</button><button>Ce trimestre</button><button>Depuis le début</button></div></div>
<div class="m-card" style="display:flex;flex-direction:column;gap:12px"><p class="m-lab">3. Le texte qui accompagne le visuel</p>
<textarea class="m-in" style="min-height:170px">Cette année, j'ai rencontré 312 étudiants grâce au programme Les tisseurs de destin de la Fondation M. 7 rencontres, des dizaines de questions, et autant de jeunes qui repartent avec une idée plus claire de leur avenir.

Quelqu'un m'a ouvert une porte un jour. À mon tour. Et vous, quel fil allez-vous tisser ?

#TisseursDeDestin #FondationM #Orientation #Sénégal</textarea>
<p class="m-aide">Texte proposé par la Fondation. Vous pouvez le modifier librement.</p></div></div>
<div class="sh-col"><div class="sh-post" style="background-image:url({U("mer2")});background-position:center 60%">
<div class="sh-top"><span style="display:flex;align-items:center;gap:8px;background:none;color:#fff;padding:0;font:800 16px Schibsted Grotesk,sans-serif">{STAR(20,"#fff")}Fondation M</span><span>Les tisseurs de destin</span></div>
<div><p class="sh-big">312</p><p class="sh-lab">jeunes inspirés cette année</p><div class="sh-row"><span><b>7</b>rencontres</span><span><b>4,8/5</b>note des étudiants</span><span><b>14 h</b>données</span></div>
<div class="sh-who"><img src="/_blob/97bb7ccab2c1e71a6949b7b5495a78ed" alt="Baïla Diallo" style="width:44px;height:44px;border-radius:50%;object-fit:cover;object-position:center 20%;border:2px solid #fff"><span><b>Baïla Diallo</b><br><small style="color:#f1ecf6">Juriste en droit social</small></span><em>#TisseursDeDestin</em></div></div></div>
<div class="sh-act"><a href="{L("IntPartager")}" class="m-btn m-btn--accent">{ic(I["dl"],16)}Télécharger l'image</a><a href="{L("IntPartager")}" class="m-btn">{ic(I["copier"],16)}Copier le texte</a></div>
<div class="sh-act"><a href="#" class="m-btn m-btn--petit">LinkedIn</a><a href="#" class="m-btn m-btn--petit">Facebook</a><a href="#" class="m-btn m-btn--petit">WhatsApp</a><a href="#" class="m-btn m-btn--petit">X</a></div>
<p class="m-note">La Fondation voit combien de partages ont été faits, pas leur contenu.</p></div></div>''',
 h=980, css=SHCSS)

# ---------------- OnbIntMobile aligné sur « Premiers pas »
OMCSS = '''
.om{display:flex;flex-direction:column;height:844px;background:#f7f5f2}
.om-ph{height:300px;background:#23003f center/cover no-repeat;position:relative;color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:20px}
.om-ph::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,0,28,.5) 0%,rgba(15,0,28,0) 35%,rgba(15,0,28,.85) 100%)}
.om-ph>*{position:relative}
.om-ph small{color:#fffdb4;font-weight:700;font-size:12px}
.om-ph h1{font:800 26px/30px "Schibsted Grotesk",sans-serif;margin:4px 0 0}
.om-b{flex:1;padding:18px 20px 20px;display:flex;flex-direction:column;gap:12px}
.om-prog{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
.om-prog span{height:4px;border-radius:4px;background:#23003f}
.om-prog span:last-child{background:#c9400c}
.om-t{display:grid;grid-template-columns:40px 1fr auto;gap:12px;align-items:center;background:#fff;border-radius:14px;padding:12px 14px}
.om-t i{width:40px;height:40px;border-radius:10px;background:#ece6f3;display:grid;place-items:center;font-style:normal}
.om-t b{display:block;font-size:14px}
.om-t small{color:#5b4a73;font-size:12px}
.om-t em{font-style:normal;font-weight:700;font-size:12px;color:#c9400c}
.om-btn{display:flex;align-items:center;justify-content:center;height:52px;border-radius:999px;background:#c9400c;color:#fff;font:700 16px "Hanken Grotesk",sans-serif;margin-top:auto}
'''
mob('OnbIntMobile','Intervenant : premiers pas (mobile)','onboarding',
 f'''<div class="om"><div class="om-ph" style="background-image:url({U("baila")});background-position:center 20%"><span style="display:flex;align-items:center;gap:8px;font:800 17px Schibsted Grotesk,sans-serif">{STAR(20,"#fff")}Fondation M</span><div><small>Bienvenue</small><h1>Bienvenue, Monsieur Diallo. Merci pour votre engagement.</h1></div></div>
<div class="om-b"><div class="om-prog"><span></span><span></span><span></span><span></span><span></span></div><p style="font-size:12px;color:#5b4a73;margin:0">Dernière étape : vos premiers pas</p>
<p style="font:800 20px/24px Schibsted Grotesk,sans-serif;margin:0">Trois gestes pour bien démarrer</p>
<a href="{L("IntProfil")}" class="om-t"><i>{ic(I["profil"],18)}</i><span><b>Compléter votre profil</b><small>Une photo et trois lignes</small></span><em>2 min</em></a>
<a href="{L("IntProposition")}" class="om-t"><i>{ic(I["propo"],18)}</i><span><b>Répondre à votre proposition</b><small>UCAD, droit du travail, 18 déc.</small></span><em>1 min</em></a>
<a href="{L("IntSupport")}" class="om-t"><i>{ic(I["dl"],18)}</i><span><b>Préparer un support</b><small>Facultatif, avant la session</small></span><em>5 min</em></a>
<a href="{L("IntMobile")}" class="om-btn">Accéder à mon espace</a></div></div>''', css=OMCSS)

for n,(t,h,hh_,w,pg) in B.items():
    open(P+L(n),'w').write(h)
json.dump({L(n):(t,hh_,w,pg) for n,(t,h,hh_,w,pg) in B.items()}, open('/tmp/new2.json','w'), ensure_ascii=False)
print(list(B))
