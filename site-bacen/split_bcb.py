# Divide o combo Bacen Auditor Perfil 1 em 2 partes por disciplina inteira (28/12/2026).
# Uso: python3 -I split_bcb.py entrada.apkg saida_p1.apkg saida_p2.apkg
# P2 (liberada no 8º dia) = 03 Raciocínio Lógico Matemático e 07 Direito (Adm., Comercial, Empresarial e Penal).
import sqlite3,json,zipfile,shutil,os,sys,tempfile
src,out1,out2=sys.argv[1:4]
P2={'03 Raciocínio Lógico Matemático','07 Direito Administrativo, Comercial, Empresarial e Penal'}
z=zipfile.ZipFile(src); names=z.namelist()
for keep,out in ((lambda s:s not in P2,out1),(lambda s:s in P2,out2)):
    d=tempfile.mkdtemp(); z.extractall(d); f=os.path.join(d,'collection.anki2'); c=sqlite3.connect(f)
    decks={int(k):v for k,v in json.loads(c.execute('select decks from col').fetchone()[0]).items()}
    def disc(did):
        p=decks[did]['name'].split('::'); return p[1] if len(p)>1 else None
    drop=[did for did in decks if disc(did) and not keep(disc(did))]
    nids=set(nid for nid,did in c.execute('select nid,did from cards') if disc(did) is not None and not keep(disc(did)))
    c.executemany('delete from cards where nid=?',[(n,) for n in nids]); c.executemany('delete from notes where id=?',[(n,) for n in nids])
    c.execute('delete from graves')
    for did in drop: del decks[did]
    c.execute('update col set decks=?',(json.dumps({str(k):v for k,v in decks.items()}),)); c.commit(); c.execute('vacuum'); c.close()
    with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as o:
        for n in names: o.write(f,n) if n=='collection.anki2' else o.write(os.path.join(d,n),n)
    shutil.rmtree(d)
