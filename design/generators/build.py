import json, sys, importlib
sys.path.insert(0, '/home/claude/gen')
from base import OUT, write

PAGES = [{"id":"fondation","name":"Fondation"},{"id":"universite","name":"Université"},{"id":"intervenant","name":"Intervenant"},{"id":"etudiant","name":"Étudiant (mobile)"},{"id":"acces","name":"Connexion et inscription"}]

def layout(c, page, boards):
    """boards: list of (file,title,w,h). Desktop in 2 columns, mobile in a row after."""
    desk = [b for b in boards if b[2] > 500]
    mob = [b for b in boards if b[2] <= 500]
    y = 0; col = 0; rowh = 0
    for f,t,w,h in desk:
        x = col * (1440 + 120)
        c['boards'][f] = {"x":x,"y":y,"w":w,"h":h,"title":t,"page":page,"expand":"fill"}
        rowh = max(rowh, h); col += 1
        if col == 2: col = 0; y += rowh + 160; rowh = 0
    if col: y += rowh + 160
    x = 0
    for f,t,w,h in mob:
        c['boards'][f] = {"x":x,"y":y,"w":w,"h":h,"title":t,"page":page}
        x += w + 120
    for f,*_ in boards:
        if f not in c['order']: c['order'].append(f)

def run(modname, page):
    m = importlib.import_module(modname)
    c = json.load(open(f'{OUT}/canvas.json'))
    c['pages'] = PAGES
    boards = []
    for f,(t,html,h) in m.B.items():
        write(f, html)
        w = 390 if 'class="e m"' in html else 1440
        boards.append((f,t,w,h))
    pre = getattr(m, 'PRE', [])
    layout(c, page, pre + boards)
    c['notes'] = {k:v for k,v in c['notes'].items() if k not in ('t1','t2')}
    c['launch'] = {"view":"canvas","page":"fondation"}
    json.dump(c, open(f'{OUT}/canvas.json','w'), ensure_ascii=False, indent=2)
    print([b[0] for b in boards])

if __name__ == '__main__':
    run(sys.argv[1], sys.argv[2])
