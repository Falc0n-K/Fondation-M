import json, os
OUT = '/home/claude/canvas/project'
BASE_CSS = open('/home/claude/gen/base.css').read()

EXTRA_CSS = '''
.m-h1{font:800 30px/36px "Schibsted Grotesk",sans-serif}
.m-h2{font:800 20px/26px "Schibsted Grotesk",sans-serif}
.m-tabs{display:flex;gap:4px;border-bottom:1px solid var(--line);overflow-x:auto}
.m-tabs button{height:42px;padding:0 14px;border:0;background:none;color:var(--ink2);font:600 14px "Hanken Grotesk",sans-serif;border-bottom:2px solid transparent;margin-bottom:-1px;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:8px}
.m-tabs button[aria-selected=true]{color:var(--ink);border-bottom-color:var(--accent)}
.m-tabs button:focus-visible{outline:3px solid var(--ink);outline-offset:-3px}
.m-tabs i{font-style:normal;font-size:11px;background:var(--tint);color:var(--ink);border-radius:999px;padding:1px 8px}
.m-toolbar{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.m-search{display:flex;align-items:center;gap:8px;height:40px;padding:0 14px;border:1px solid #85779a;border-radius:999px;background:#fff;min-width:280px}
.m-search input{border:0;outline:0;flex:1;font:500 14px "Hanken Grotesk",sans-serif;color:var(--ink);background:none}
.m-search:focus-within{outline:3px solid var(--ink);outline-offset:2px}
.m-pills{display:flex;flex-wrap:wrap;gap:8px}
.m-pills button{height:34px;padding:0 14px;border-radius:999px;border:1px solid #d6cfe0;background:#fff;color:var(--ink);font:600 13px "Hanken Grotesk",sans-serif;cursor:pointer}
.m-pills button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}
.m-table-wrap{overflow-x:auto}
.m-table{width:100%;border-collapse:collapse;font-size:14px}
.m-table caption{text-align:left;padding:0 0 12px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2)}
.m-table th{text-align:left;font-size:12px;font-weight:700;color:var(--ink2);padding:10px 12px;border-bottom:1px solid var(--line);white-space:nowrap}
.m-table td{padding:12px;border-bottom:1px solid var(--line);vertical-align:middle}
.m-table tr:last-child td{border-bottom:0}
.m-table .m-who{display:flex;align-items:center;gap:10px;font-weight:600}
.m-table .m-sub{display:block;font-weight:400;font-size:12px;color:var(--ink2)}
.m-st{display:inline-flex;align-items:center;gap:6px;font-weight:600;white-space:nowrap}
.m-st::before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor;flex:none}
.m-pag{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:14px;font-size:13px;color:var(--ink2)}
.m-pag div{display:flex;gap:6px}
.m-tag{display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:999px;background:var(--tint);font-size:12px;font-weight:600;color:var(--ink)}
.m-tags{display:flex;flex-wrap:wrap;gap:6px}
.m-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:20px}
.m-pc{display:flex;flex-direction:column;gap:14px}
.m-pc-top{display:flex;align-items:center;gap:12px}
.m-pc-top b{display:block;font-weight:700}
.m-pc-top span{font-size:12px;color:var(--ink2)}
.m-av--l{width:48px;height:48px;font-size:15px}
.m-av--xl{width:72px;height:72px;font-size:22px}
.m-meta{display:flex;flex-wrap:wrap;gap:16px;font-size:13px;color:var(--ink2)}
.m-meta span{display:inline-flex;align-items:center;gap:6px}
.m-frise{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.m-frise li{position:relative;padding:0 0 20px 28px}
.m-frise li::before{content:"";position:absolute;left:5px;top:6px;width:10px;height:10px;border-radius:50%;background:#fff;border:2px solid var(--ink)}
.m-frise li::after{content:"";position:absolute;left:10px;top:20px;bottom:0;width:2px;background:var(--line)}
.m-frise li:last-child::after{display:none}
.m-frise li[data-e=fait]::before{background:var(--ink)}
.m-frise li[data-e=cours]::before{border-color:var(--accent);background:var(--accent)}
.m-frise li[data-e=avenir]::before{border-color:#c9bfd6}
.m-frise b{display:block;font-weight:700}
.m-frise small{font-size:12px;color:var(--ink2)}
.m-dl{display:grid;grid-template-columns:160px 1fr;gap:12px 20px;margin:0;font-size:14px}
.m-dl dt{color:var(--ink2)}
.m-dl dd{margin:0;font-weight:600}
.m-big{font:800 36px/40px "Schibsted Grotesk",sans-serif}
.m-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px}
.m-kpi2{display:flex;flex-direction:column;gap:6px}
.m-kpi2 .m-evol{font-size:12px;font-weight:600;color:var(--ink2)}
.m-bar{height:8px;border-radius:8px;background:var(--line);overflow:hidden}
.m-bar span{display:block;height:100%;border-radius:8px;background:var(--ink)}
.m-bar--a span{background:var(--accent)}
.m-hbar{display:grid;grid-template-columns:110px 1fr 40px;align-items:center;gap:12px;font-size:13px}
.m-hbar b{text-align:right}
.m-vide{display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;padding:48px 24px}
.m-vide p{color:var(--ink2);max-width:420px}
.m-ico{width:56px;height:56px;border-radius:50%;background:var(--tint);display:grid;place-items:center}
.m-overlay{position:absolute;inset:0;background:rgba(35,0,63,.45);display:grid;place-items:center;padding:24px}
.m-modal{width:100%;max-width:520px;background:#fff;border-radius:20px;box-shadow:0 8px 32px rgba(35,0,63,.18);padding:28px;display:flex;flex-direction:column;gap:18px}
.m-toast{display:inline-flex;align-items:center;gap:12px;background:var(--ink);color:#fff;border-radius:999px;padding:10px 12px 10px 18px;font-weight:600;box-shadow:0 8px 32px rgba(35,0,63,.18)}
.m-toast button{border:0;background:none;color:#fffdb4;font:700 13px "Hanken Grotesk",sans-serif;border-bottom:1px solid currentColor;cursor:pointer;padding:0}
.m-switch{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:48px}
.m-switch input{appearance:none;width:44px;height:26px;border-radius:999px;background:#c9bfd6;position:relative;cursor:pointer;flex:none;margin:0}
.m-switch input::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .15s}
.m-switch input:checked{background:var(--ink)}
.m-switch input:checked::after{left:21px}
.m-switch input:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.m-check{display:flex;align-items:center;gap:12px;min-height:48px;border-top:1px solid var(--line);cursor:pointer}
.m-check:first-child{border-top:0}
.m-check input{width:20px;height:20px;accent-color:#23003f;margin:0;flex:none}
.m-check span{flex:1;font-weight:600}
.m-qr{display:grid;place-items:center;background:#fff;border-radius:20px;padding:20px}
.m-auth{min-height:900px;background:#f7f5f2;display:flex;flex-wrap:wrap;color:var(--ink);font:400 14px/20px "Hanken Grotesk",system-ui,sans-serif}
.m-auth *{box-sizing:border-box}
.m-auth p,.m-auth h1,.m-auth h2{margin:0}
.m-auth-side{flex:1 1 480px;background:var(--accent);color:#fff;padding:48px;display:flex;flex-direction:column;justify-content:space-between;gap:32px}
.m-auth-side h2{font:800 44px/48px "Schibsted Grotesk",sans-serif;max-width:520px}
.m-auth-side p{font-size:17px;line-height:26px;max-width:480px}
.m-auth-main{flex:1 1 560px;display:grid;place-items:center;padding:48px}
.m-auth-card{width:100%;max-width:440px;display:flex;flex-direction:column;gap:22px}
.m-choice{display:flex;align-items:flex-start;gap:14px;padding:18px;border:1.5px solid var(--line);border-radius:16px;background:#fff;cursor:pointer}
.m-choice:has(input:checked){border-color:var(--ink);background:var(--tint)}
.m-choice input{accent-color:#23003f;width:18px;height:18px;margin:3px 0 0}
.m-choice b{display:block;font-size:15px;margin-bottom:2px}
.m-choice p{color:var(--ink2)}
.m-tabbar{display:flex;justify-content:space-around;background:#fff;border-top:1px solid var(--line);padding:8px 4px 16px;margin:0 -20px -20px}
.m-tabbar a{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;font-weight:600;color:var(--ink2);min-width:64px;padding:6px 0;border-radius:12px}
.m-tabbar a[aria-current]{color:var(--accent)}
.m-week{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}
.m-day{display:flex;flex-direction:column;gap:10px}
.m-day>p{font-size:12px;font-weight:700;color:var(--ink2)}
.m-day>p b{display:block;font:800 22px/26px "Schibsted Grotesk",sans-serif;color:var(--ink)}
.m-ev{border-radius:12px;padding:10px 12px;background:var(--tint);font-size:12px;line-height:16px}
.m-ev b{display:block;font-size:13px;margin-bottom:2px}
.m-ev--a{background:#fbe9e1}
.m-ev--i{background:var(--ink);color:#fff}
.m-matrix td,.m-matrix th{text-align:center}
.m-matrix td:first-child,.m-matrix th:first-child{text-align:left}
.m-ok-ico{color:var(--ink);font-weight:700}
.m-no-ico{color:#b8aec6}
.m-quote{border-radius:12px;background:#f7f5f2;padding:14px 16px;font-size:14px;line-height:21px}
.m-quote small{display:block;margin-top:6px;font-size:12px;color:var(--ink2)}

.ph{position:relative;overflow:hidden;background-color:#d9cfc4;background-image:repeating-linear-gradient(135deg,rgba(35,0,63,.05) 0 2px,transparent 2px 14px);border-radius:24px;display:grid;place-items:center;color:#5b4a73;min-height:200px}
.ph-lab{display:inline-flex;align-items:center;gap:8px;max-width:80%;text-align:center;font:600 13px/18px "Hanken Grotesk",sans-serif;background:rgba(255,255,255,.85);border-radius:999px;padding:8px 14px}
.ph--dark{background-color:#4b3b47}
.ph--dark .ph-lab{background:rgba(255,255,255,.9)}
.m-auth-side{position:relative;overflow:hidden;background-color:#4b3b47 !important;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.04) 0 2px,transparent 2px 14px)}
.m-auth-side>*{position:relative;z-index:1}
.m-auth-side .ph-lab{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1}
.m-auth-side>div:not(.ph-lab){background:rgba(35,0,63,.62);border-radius:20px;padding:24px;margin-top:auto}
.m-auth-side>p{background:rgba(35,0,63,.62);border-radius:999px;padding:6px 14px;align-self:flex-start}
.m a.m-btn,.s a.s-btn{text-decoration:none}.m a.m-btn--accent,.m a.m-btn--plein{color:#fff}.m a.m-btn--accent:hover{background:#a93409}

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

.m a.m-btn{color:var(--ink)}.m a.m-btn--accent,.m a.m-btn--plein{color:#fff}

img.m-av{object-fit:cover;object-position:center 20%;padding:0;background:#ece6f3}
'''

CSS = BASE_CSS + EXTRA_CSS
open(os.path.join(OUT, 'fm.css'), 'w').write(CSS)

def ic(d, s=18, c='currentColor', w=1.8):
    return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'

I = {
 'accueil':'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 'demandes':'<path d="M4 4h16v12H8l-4 4z"/>',
 'interv':'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .8 3.2 2.6 3.5 5.2"/>',
 'univ':'<path d="M3 9l9-5 9 5-9 5zM7 11.5V16c1.5 1.5 3 2 5 2s3.5-.5 5-2v-4.5"/>',
 'sessions':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 'eval':'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
 'impact':'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 'equipe':'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/><path d="M19 3l1.5 1.5L23 2"/>',
 'aide':'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>',
 'param':'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
 'sortie':'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
 'propo':'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
 'profil':'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
 'recherche':'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 'horloge':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 'lieu':'<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
 'groupe':'<circle cx="9" cy="9" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.6-3 3-5 6-5s5.4 2 6 5M15 15.5c2.6 0 4.6 1.6 5.2 4.5"/>',
 'cal':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 'check':'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 'x':'<path d="M6 6l12 12M18 6L6 18"/>',
 'cadenas':'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 'qr':'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
 'liste':'<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
 'dl':'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
 'plus':'<path d="M12 5v14M5 12h14"/>',
 'cloche':'<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9zM10 20a2 2 0 0 0 4 0"/>',
 'fleche':'<path d="M5 12h14M13 6l6 6-6 6"/>',
 'retour':'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 'mail':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 'fichier':'<path d="M14 3H6v18h12V7zM14 3v4h4"/>',
 'info':'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
 'lien':'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
}

STAR = lambda s=22, c='#fff': f'<svg width="{s}" height="{s}" viewBox="0 0 22 22" aria-hidden="true"><g stroke="{c}" stroke-width="2.4" stroke-linecap="round"><path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4"/></g></svg>'

MENUS = {
 'fondation': [('accueil','Accueil'),('demandes','Demandes',7),('interv','Intervenants',4),('univ','Universités'),('sessions','Sessions'),('eval','Évaluations'),('impact','Impact'),('equipe','Équipe et rôles')],
 'universite': [('accueil','Accueil'),('demandes','Mes demandes'),('interv','Intervenants'),('sessions','Sessions'),('eval','Évaluations')],
 'intervenant': [('accueil','Accueil'),('propo','Propositions',2),('sessions','Mes sessions'),('profil','Mon profil')],
}
USERS = {
 'fondation': ('AD','Awa Diop','Coordination'),
 'universite': ('UG','Moussa Sarr','Université Gaston Berger'),
 'intervenant': ('AN','Aïssatou Ndiaye','Intervenante'),
}

def sidebar(role, active):
    ini, nom, sub = USERS[role]
    items = []
    for it in MENUS[role]:
        k, lab = it[0], it[1]
        cnt = f'<i>{it[2]}</i>' if len(it) > 2 else ''
        cur = ' aria-current="page"' if lab == active else ''
        items.append(f'<a href="#"{cur}>{ic(I[k])}{lab}{cnt}</a>')
    return f'''<nav class="m-side" aria-label="Menu principal">
<a href="#" class="m-logo">{STAR()}Fondation M</a>
<div class="m-user"><span class="m-av m-av--i">{ini}</span><div><b>{nom}</b><span>{sub}</span></div></div>
<div class="m-nav">
{chr(10).join(items)}
</div>
<div class="m-bas">
<a href="#">{ic(I['aide'])}Aide</a>
<a href="#">{ic(I['param'])}Paramètres</a>
<a href="#">{ic(I['sortie'])}Se déconnecter</a>
</div>
</nav>'''

def doc(title, inner, w, h, extra_style=''):
    return f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
<link rel="stylesheet" href="fm.css">
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&family=Schibsted+Grotesk:wght@800&display=swap">
<style>
body{{margin:0}}{extra_style}
</style>
</helmet>
{inner}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{
renderVals() {{
return {{}};
}}
}}
</script>
</body>
</html>
'''

def desk(title, role, active, main, h=900):
    inner = f'<div class="m" style="min-height:{h}px">\n{sidebar(role, active)}\n<main class="m-main">\n{main}\n</main>\n</div>'
    return doc(title, inner, 1440, h)

def mobile(title, main, h=844):
    inner = f'<div class="e m" style="min-height:0;flex-wrap:nowrap;height:{h}px">\n{main}\n</div>'
    return doc(title, inner, 390, h)

def head(t, sub='', actions=''):
    s = f'<p class="m-sous">{sub}</p>' if sub else ''
    a = f'<div class="m-btns">{actions}</div>' if actions else ''
    return f'<header class="m-head"><div><h1 class="m-h1">{t}</h1>{s}</div>{a}</header>'

def ariane(*parts):
    out = []
    for p in parts[:-1]:
        out.append(f'<a href="#">{p}</a><span aria-hidden="true">/</span>')
    out.append(f'<span aria-current="page">{parts[-1]}</span>')
    return f'<nav class="m-ariane" aria-label="Fil d\'Ariane">{"".join(out)}</nav>'

def btn(t, k='', small=False, icon=None, typ='button'):
    cls = 'm-btn' + (f' m-btn--{k}' if k else '') + (' m-btn--petit' if small else '')
    i = ic(I[icon], 16) if icon else ''
    return f'<button class="{cls}" type="{typ}">{i}{t}</button>'

def st(t, kind='doux'):
    col = {'alerte':'m-alerte','doux':'m-doux','ok':'m-ok'}[kind]
    return f'<span class="m-st {col}">{t}</span>'

AVC = ['', 'm-av--t', 'm-av--j']
def av(ini, n=0, size=''):
    return f'<span class="m-av {AVC[n % 3]} {size}">{ini}</span>'

def tags(*t):
    return '<div class="m-tags">' + ''.join(f'<span class="m-tag">{x}</span>' for x in t) + '</div>'

def write(name, html):
    open(os.path.join(OUT, name), 'w').write(html)
