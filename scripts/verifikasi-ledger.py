import json,glob,re,csv,os
DISK={'40/2007','37/2004','5/1999','8/1999','48/2009','39/1999','28/2014','20/2016','13/2016','1/2023','20/2025','7/2017','32/2009','23/2019','11/2012','31/1999','11/2008','1/2024','27/2022','17/2023','20/2023','31/1997','3/2006','50/2009','7/1989','1/1974','16/2019','30/2014','5/1986','9/2004','51/2009','14/1985','5/2004','13/2003','4/2023','26/2000','12/2011','13/2022','15/2019','24/2009','30/1999','4/1996','14/2002','25/2009','18/2011','2/2004'}
rows=[]
for p in sorted(glob.glob('content/cards/*.json')):
    for c in json.load(open(p)):
        if not c.get('needsVerification'): continue
        s=' '.join(str(x) for x in (c.get('question'),c.get('explanation'),' '.join(c.get('options') or []),c.get('source',{}).get('reference'),c.get('source',{}).get('title')))
        laws=set(re.findall(r'\b(\d{1,3}/(?:19|20)\d\d)\b',s))
        civ=bool(re.search(r'KUH ?Perdata|KUHPerdata|KUH Perdata',s));uud=bool(re.search(r'UUD',s))
        if c.get('topicId')=='tkp': st,why='tidak_ada_kunci_hukum','soal sikap/situasional (TKP)'
        elif laws & DISK or civ or uud: st,why='sumber_ada_belum_terbukti',', '.join(sorted(laws&DISK)+(['KUHPerdata'] if civ else [])+(['UUD'] if uud else []))
        elif laws: st,why='sumber_belum_ada',', '.join(sorted(laws))
        else: st,why='belum_dipilah','kartu tidak menyebut dasar hukum'
        rows.append((c['id'],c.get('topicId'),st,why))
os.makedirs('docs/verifikasi',exist_ok=True)
man={}
if os.path.exists('docs/verifikasi/catatan-manual.csv'):
    man={r['id']:r for r in csv.DictReader(open('docs/verifikasi/catatan-manual.csv'))}
rows=[(i,t,man[i]['status'],man[i]['keterangan']) if i in man else (i,t,a,b) for i,t,a,b in rows]
with open('docs/verifikasi/kartu-bertanda.csv','w',newline='') as f:
    w=csv.writer(f);w.writerow(['id','topik','status','keterangan']);w.writerows(rows)
import collections
n=collections.Counter(r[2] for r in rows)
open('docs/verifikasi/README.md','w').write(f'''# Daftar kartu yang masih bertanda perlu diverifikasi

`kartu-bertanda.csv`: {len(rows)} kartu (diperbarui otomatis oleh skrip). Status ditentukan OTOMATIS dari teks kartu (nomor UU yang disebut), bukan hasil membaca kartu satu per satu.

| status | jumlah | arti |
|---|---|---|
| sumber_ada_belum_terbukti | {n['sumber_ada_belum_terbukti']} | kartu menyebut peraturan yang teksnya pernah dipakai, tetapi kuncinya belum terbukti |
| sumber_belum_ada | {n['sumber_belum_ada']} | menyebut peraturan yang teksnya belum diambil |
| belum_dipilah | {n['belum_dipilah']} | tidak menyebut dasar hukum |
| tidak_ada_kunci_hukum | {n['tidak_ada_kunci_hukum']} | soal TKP: tidak ada pasal yang bisa membuktikan kunci |

`catatan-manual.csv` berisi temuan hasil membaca (menimpa status otomatis). Status `sumber_ada_belum_terbukti` hanya berarti kartu menyebut peraturan yang kita punya, bukan bahwa pasti bisa dibuktikan.

Catatan: pengecek kutipan hanya mencocokkan kata, bukan makna.
''')
print(len(rows),n)
