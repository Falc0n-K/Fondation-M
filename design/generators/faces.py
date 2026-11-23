import re,glob
P='/home/claude/canvas/project/'
F={'Baïla Diallo':'97bb7ccab2c1e71a6949b7b5495a78ed','Mame Diarra Fall':'7c24f1dcb64ba6866017638a4be2e8b2','Khady Ba':'e7e7f83abd22270cfcb5cdd4e3dbfa3f','Rokhaya Gueye':'35651f900a5f0dfcc118619c90de518e','Ousmane Sy':'fa3b928274587f38266e69f3cf3f7716','Ibrahima Ndoye':'3c424ba9d89b4a664d19e3a215dc1a1e','Omar Fall':'f4d54b01682fe8c4703511561b079e3e'}
CSS='\nimg.m-av{object-fit:cover;object-position:center 20%;padding:0;background:#ece6f3}\n'
s=open(P+'fm.css').read()
if 'img.m-av{' not in s: open(P+'fm.css','w').write(s.rstrip()+CSS)
b=open('/home/claude/gen/base.py').read()
if 'img.m-av{' not in b: b=b.replace("'''\n\nCSS = BASE_CSS + EXTRA_CSS", CSS+"'''\n\nCSS = BASE_CSS + EXTRA_CSS",1); open('/home/claude/gen/base.py','w').write(b)
tot=0
for f in glob.glob(P+'*.dc.html'):
    if '/Site' in f: continue
    s=open(f).read();o=s
    for name,blob in F.items():
        # avatar span followed (within 200 chars, no other avatar) by the name
        pat=re.compile(r'<span class="(m-av[^"]*)"( style="[^"]*")?>([A-Z]{2})</span>(?=(?:(?!m-av).){0,220}?'+re.escape(name)+')',re.S)
        s=pat.sub(lambda m:f'<img class="{m.group(1)}"{m.group(2) or ""} src="/_blob/{blob}" alt="{name}">',s)
    if s!=o: open(f,'w').write(s); tot+=1
print('files',tot)
# Omar Fall devient photographe
for f in ['Intervenants.dc.html','UnivCatalogue.dc.html']:
    s=open(P+f).read()
    s=s.replace('Omar Fall</b><span>Ingénieur agronome','Omar Fall</b><span>Photographe et réalisateur')
    s=re.sub(r'(Omar Fall.{0,400}?)<span class="m-tag">Agronomie</span><span class="m-tag">Environnement</span>',r'\1<span class="m-tag">Arts et culture</span><span class="m-tag">Entrepreneuriat</span>',s,flags=re.S)
    open(P+f,'w').write(s)
