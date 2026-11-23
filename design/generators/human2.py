import re
P='/home/claude/canvas/project/'
CSS='''
.m-eye{font-weight:700;font-size:13px;line-height:18px;color:var(--accent);margin-bottom:6px}
.m-topbar{display:flex;justify-content:flex-end;align-items:center;gap:10px;margin:-12px 0 -8px}
.m-ask{display:flex;align-items:center;gap:10px;height:42px;padding:0 8px 0 16px;border-radius:999px;background:#fff;border:1px solid #d6cfe0;color:var(--ink2);font-weight:500;min-width:360px}
.m-ask span{flex:1}
.m-ask svg{color:var(--accent)}
.m-ask kbd{font:600 11px "Hanken Grotesk",sans-serif;background:var(--tint);color:var(--ink);border-radius:8px;padding:4px 8px}
.m-ask:focus-visible,.m-bell:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.m-bell{position:relative;width:42px;height:42px;border-radius:50%;background:#fff;border:1px solid #d6cfe0;display:grid;place-items:center;color:var(--ink)}
.m-bell i{position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:var(--accent);color:#fff;font:700 11px/20px "Hanken Grotesk",sans-serif;font-style:normal;text-align:center;border:2px solid #f7f5f2}
.m-sec-t{font:800 20px/26px "Schibsted Grotesk",sans-serif;margin-bottom:-8px}
.m-sec-t small{display:block;font:400 14px/20px "Hanken Grotesk",sans-serif;color:var(--ink2);margin-top:2px}
'''
f=open(P+'fm.css').read()
if '.m-topbar' not in f: open(P+'fm.css','w').write(f.rstrip()+'\n'+CSS)
b=open('/home/claude/gen/base.py').read()
if '.m-topbar' not in b:
    b=b.replace("'''\n\nCSS = BASE_CSS + EXTRA_CSS", CSS+"'''\n\nCSS = BASE_CSS + EXTRA_CSS",1); open('/home/claude/gen/base.py','w').write(b)
def patch(fn, reps):
    s=open(P+fn).read()
    for a,c in reps:
        if a not in s: print('MISS',fn,a[:50]); continue
        s=s.replace(a,c,1)
    open(P+fn,'w').write(s)
patch('IntAccueil.dc.html',[('<div class="m-kpis">','<h2 class="m-sec-t">Voici vos chiffres impactants pour la jeunesse<small>Chaque session laisse une trace. Merci.</small></h2>\n<div class="m-kpis">'),
  ('>Propositions de la Fondation<','>Des étudiants vous attendent<'),('>Prochaine session<','>Votre prochaine rencontre<'),('>Sessions données<','>Rencontres animées<'),('>Étudiants rencontrés<','>Jeunes inspirés<')])
patch('UnivAccueil.dc.html',[('<div class="m-kpis">','<h2 class="m-sec-t">Ce que vos étudiants ont vécu cette année<small>Chaque chiffre, ce sont des jeunes qui repartent avec une idée plus claire de leur avenir.</small></h2>\n<div class="m-kpis">'),
  ('>Mes demandes<','>Vos demandes en cours<'),('>Prochaine session<','>Votre prochaine rencontre<'),('>Étudiants présents<','>Étudiants présents (émargés)<')])
patch('BailleurAccueil.dc.html',[('<div class="m-kpis">','<h2 class="m-sec-t">Ce que votre soutien a rendu possible<small>Derrière ces chiffres, des jeunes qui ont rencontré un métier.</small></h2>\n<div class="m-kpis">')])
patch('Minimal.dc.html',[('>À surveiller<','>À ne pas laisser filer<'),('>Dernières demandes<','>Les dernières demandes des campus<'),('class="m-lab">Impact<','class="m-lab">Ce que nous tissons ensemble<')])
