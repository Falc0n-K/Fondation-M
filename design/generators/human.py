import re,json,glob,sys
sys.path.insert(0,'/home/claude/gen')
from base import ic, I
P='/home/claude/canvas/project/'
SPARK='<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'
NOTIF={'fondation':'NotifFondation','universite':'NotifUniv','intervenant':'NotifInt','beta':'NotifFondation'}
ASK={'fondation':'AssistantFondation','universite':'AssistantUniv','intervenant':'AssistantUniv','beta':'AssistantUniv'}
CNT={'fondation':5,'universite':3,'intervenant':2,'beta':1}
def topbar(role):
    return (f'<div class="m-topbar"><a href="{ASK[role]}.dc.html" class="m-ask">{ic(SPARK,16)}<span>Une question ? Demandez à l\'assistant</span><kbd>Ctrl K</kbd></a>'
            f'<a href="{NOTIF[role]}.dc.html" class="m-bell" aria-label="Notifications, {CNT[role]} non lues">{ic(I["cloche"],20)}<i>{CNT[role]}</i></a></div>')
# file: (eyebrow, new h1 or None, new sub or None)
C={
'Minimal':("Le métier à tisser du jour","Bonjour Awa, merci de faire le lien chaque jour","7 demandes attendent une réponse. Derrière chacune, une salle de jeunes qui espère une rencontre."),
'Demandes':("Les besoins des universités","Chaque demande est une promesse faite à des étudiants",None),
'DemandeDetail':("Une demande à tisser",None,None),
'DemandeProposer':("Trouver le bon fil",None,None),
'Intervenants':("Nos tisseurs de destin","Celles et ceux qui donnent de leur temps","38 professionnels validés par la Fondation. Merci à chacun d'eux."),
'IntervenantFiche':("Une nouvelle candidature",None,None),
'Universites':("Nos universités partenaires","Les campus où se tissent les destins",None),
'Sessions':("L'agenda des rencontres","Les sessions à venir",None),
'Evaluations':("La voix des étudiants","Ce que les jeunes nous disent",None),
'Impact':("Fil après fil","Voici l'impact de notre travail sur la jeunesse",None),
'Equipe':("L'équipe de la Fondation","Celles et ceux qui tiennent le métier à tisser",None),
'FondationBailleurs':("Nos soutiens","Les partenaires qui rendent les rencontres possibles",None),
'UnivAccueil':("Bienvenue","Bonjour Moussa, merci d'ouvrir vos amphis aux parcours réels","Université Gaston Berger, Saint-Louis. Vos étudiants ont rencontré 6 professionnels ce trimestre."),
'UnivDemandesVide':("Vos demandes","Votre première rencontre commence ici","Faites une demande, la Fondation trouve le bon tisseur de destin pour vos étudiants."),
'UnivDemandeDetail':("Suivi de votre demande",None,None),
'UnivCatalogue':("Les tisseurs de destin","Des parcours prêts à inspirer vos étudiants",None),
'UnivQR':("Le jour J",None,None),
'UnivBilan':("Ce que la session a semé",None,None),
'IntAccueil':("Bienvenue","Bienvenue Monsieur Diallo, merci pour votre engagement au quotidien","Grâce à vous, 312 étudiants ont découvert votre métier depuis mars."),
'IntProposition':("Une université a besoin de vous",None,None),
'IntSessions':("Vos rencontres","Les étudiants que vous avez inspirés",None),
'IntProfil':("Votre fil","Votre profil de tisseur de destin",None),
'BailleurAccueil':("Bienvenue","Bonjour Binta, voici ce que votre soutien fait naître",None),
'BailleurProgramme':("Votre programme",None,None),
'BailleurDemandes':("Vos échanges avec la Fondation",None,None),
'BailleurRapports':("Vos rapports d'impact","Des chiffres, et surtout des visages",None),
}
c=json.load(open(P+'canvas.json'))
done=[]
for f,v in c['boards'].items():
    pg=v['page']
    if pg in ('site','onboarding','etudiant') or v['w']!=1440: continue
    s=open(P+f).read()
    if 'm-main' not in s: continue
    n=f[:-8]
    role = 'universite' if n.startswith(('Univ','Demande.')) or n=='Demande' else 'intervenant' if n.startswith('Int') and n!='Intervenants' and n!='IntervenantFiche' else 'beta' if n.startswith('Bailleur') else 'fondation'
    if 'm-topbar' not in s:
        s=re.sub(r'(<main class="m-main">\s*)', lambda m: m.group(1)+topbar(role)+'\n', s, count=1)
    if n in C:
        eye,h1,sub=C[n]
        m=re.search(r'<header class="m-head">\s*(<div>)?(<h1[^>]*>)(.*?)</h1>(<p class="m-sous">.*?</p>)?',s,re.S)
        if m:
            h=m.group(2)+(h1 or m.group(3))+'</h1>'
            sp = f'<p class="m-sous">{sub}</p>' if sub else (m.group(4) or '')
            rep='<header class="m-head"><div><p class="m-eye">'+eye+'</p>'+h+sp
            if not m.group(1):  # h1 was not wrapped
                rep+='</div>'
            s=s[:m.start()]+rep+s[m.end():]
    open(P+f,'w').write(s); done.append(f)
print(len(done))
# persona rename
for f in glob.glob(P+'*.dc.html'):
    if '/Site' in f: continue
    s=open(f).read();o=s
    s=s.replace('<span class="m-av m-av--i">AN</span><div><b>Aïssatou Ndiaye</b><span>Intervenante</span>','<span class="m-av m-av--i">BD</span><div><b>Baïla Diallo</b><span>Tisseur de destin</span>')
    s=s.replace('Aïssatou Ndiaye','Baïla Diallo').replace('>AN</span><div><b>Baïla','>BD</span><div><b>Baïla').replace("Juriste d'entreprise","Juriste en droit social")
    s=s.replace('Bonjour Aïssatou','Bienvenue Monsieur Diallo')
    if s!=o: open(f,'w').write(s)
