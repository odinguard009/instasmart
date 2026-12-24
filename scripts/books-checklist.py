#!/usr/bin/env python3
"""Tulis docs/RENCANA-BUKU.md: daftar semua bab yang harus ada dan mana yang sudah jadi.
Format PLAN: id-buku: "no:dari-sampai" per bab. Jalankan dari akar repo."""
import glob, json

PLAN = {
    'kuhp-1': 'I:1-11 II:12-50 III:51-131 IV:132-143 V:144-186 VI:187-187',
    'kuhp-2': 'I:188-216 II:217-220 III:221-231 IV:232-233 V:234-277 VI:278-299 VII:300-305 VIII:306-346 IX:347-372 X:373-373 XI:374-381 XII:382-390 XIII:391-400 XIV:401-405 XV:406-427 XVI:428-432 XVII:433-442 XVIII:443-445 XIX:446-456 XX:457-457 XXI:458-465 XXII:466-473 XXIII:474-475 XXIV:476-481 XXV:482-485 XXVI:486-491 XXVII:492-510 XXVIII:511-520 XXIX:521-526 XXX:527-541 XXXI:542-574 XXXII:575-589 XXXIII:590-596 XXXIV:597-597 XXXV:598-612 XXXVI:613-620 XXXVII:621-624',
    'kuhper-1': 'I:1-3 II:4-16 III:17-25 IV:26-102 V:103-118 VI:119-138 VII:139-179 VIII:180-185 IX:186-198 X:199-232 XI:233-249 XII:250-289 XIII:290-297 XIV:298-329 XIVA:329-329 XV:330-418 XVI:419-432 XVII:433-462 XVIII:463-498',
    'kuhper-2': 'I:499-528 II:529-569 III:570-624 IV:625-672 V:673-673 VI:674-710 VII:711-719 VIII:720-736 IX:737-755 X:756-817 XI:818-829 XII:830-873 XIII:874-1004 XIV:1005-1022 XV:1023-1043 XVI:1044-1065 XVII:1066-1125 XVIII:1126-1130 XIX:1131-1149 XX:1150-1161 XXI:1162-1232',
    'kuhper-3': 'I:1233-1312 II:1313-1351 III:1352-1380 IV:1381-1456 V:1457-1540 VI:1541-1546 VII:1547-1600 VIIA:1601-1617 VIII:1618-1652 IX:1653-1665 X:1666-1693 XI:1694-1739 XII:1740-1753 XIII:1754-1769 XIV:1770-1773 XV:1774-1791 XVI:1792-1819 XVII:1820-1850 XVIII:1851-1864',
    'kuhper-4': 'I:1865-1866 II:1867-1894 III:1895-1914 IV:1915-1922 V:1923-1928 VI:1929-1945 VII:1946-1993',
}
# Materi tanpa rentang pasal (tahap 3 dan 6).
PLAN_TOPIC = {
    'pih': ['sumber-hukum', 'subjek-objek', 'penafsiran', 'aliran', 'kaidah-dan-tujuan', 'klasifikasi-dan-sistem'],
    'formil-materiil': ['pengertian', 'pidana', 'perdata', 'tun-agama-militer'],
    'phi': ['tata-hukum', 'sumber-nasional', 'pembagian', 'keberlakuan'],
    'sejarah': ['kolonial', 'jepang', 'kemerdekaan', 'kodifikasi'],
}

def cid_of(b, v, i):
    # Bab XIVA memakai id '14a' supaya id bab (dan id soal) sesudahnya tidak bergeser.
    at = [x.split(':')[0] for x in v.split()].index('XIVA') if b == 'kuhper-1' else len(v)
    return f'{b}-{i + 1}' if i < at else f'{b}-{at}a' if i == at else f'{b}-{i}'


done = {c['id']: c for f in glob.glob('content/books/*.json') for c in json.load(open(f))['bab']}
out, total = ['# Rencana Buku', '', 'Dibuat otomatis oleh `scripts/books-checklist.py`; jangan diedit.', ''], [0, 0]
rows = {b: [(cid_of(b, v, i), f"Bab {x.split(':')[0]} (Pasal {x.split(':')[1]})") for i, x in enumerate(v.split())] for b, v in PLAN.items()}
rows.update({b: [(f'{b}-{i + 1}', name) for i, name in enumerate(v)] for b, v in PLAN_TOPIC.items()})
for book, items in rows.items():
    out += [f'## {book}', '']
    for cid, label in items:
        c = done.get(cid)
        total[0] += bool(c)
        total[1] += 1
        out.append(f"- [{'x' if c else ' '}] {cid}: {label}" + (f" — {c['judul']}, {len(c['pokok'])} pokok, {len(c['latihan'])} soal" if c else ''))
    out.append('')
out.append(f'Selesai: {total[0]} dari {total[1]} bab.')
open('docs/RENCANA-BUKU.md', 'w').write('\n'.join(out) + '\n')
print(out[-1])
