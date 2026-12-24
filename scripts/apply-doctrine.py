#!/usr/bin/env python3
"""Pasang kutipan ke soal PIH menurut content/books-src/doktrin/*.txt.

Pakai: python3 -I scripts/apply-doctrine.py <peta.txt> <dir-naskah>
<dir-naskah> berisi <kunci>.txt/.md naskah lengkap buku ajar (tidak disimpan di repo karena hak cipta);
hanya kutipan pendek yang disalin ke content/sources/doktrin-<peta>.md.
"""
import json, re, sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAX = 700
MIN_OVERLAP = 0.6
PERATURAN = {
    'kuhperdata-buku-1.md': 'KUH Perdata Buku I', 'kuhperdata-buku-2.md': 'KUH Perdata Buku II',
    'kuhperdata-buku-3.md': 'KUH Perdata Buku III', 'kuhp-2023-lengkap.md': 'KUHP (UU 1/2023)',
    'uu-12-2011-ppp-teks-pasal.md': 'UU 12/2011 jo. UU 13/2022', 'uu-48-2009-teks-pasal.md': 'UU 48/2009', 'mk-93-puu-xx-2022.md': 'Pasal 433 KUH Perdata setelah Putusan MK 93/PUU-XX/2022',
    'uud-1945-hak-warga.md': 'UUD 1945', 'uud-1945-lembaga-negara.md': 'UUD 1945',
}


def norm(t):
    t = re.sub(r'<[^>]+>|[*_#|]+', ' ', t)
    t = re.sub(r'(\w)-\n\s*(\w)', r'\1\2', t)
    return re.sub(r'\s+', ' ', t)


def words(t):
    return set(re.findall(r'[a-z0-9]{3,}', t.lower()))


def standard(src, pasal):
    # pasal: nomor (dicari di "## Pasal N"), "-" (cari di seluruh berkas), atau "=label" (seluruh berkas, dengan label)
    tail = '' if pasal == '-' else f' {pasal[1:]}' if pasal.startswith('=') else f' Pasal {pasal}'
    return (PERATURAN[src] + tail)[:200]


def main():
    mapfile, rawdir = Path(sys.argv[1]), Path(sys.argv[2])
    name = mapfile.stem
    books, urls, entries, errors = {}, {}, [], []
    for no, line in enumerate(mapfile.read_text().splitlines(), 1):
        if not line or line.startswith('#'):
            continue
        tag, rest = line.split(' ', 1)
        f = [x.strip() for x in rest.split(' | ')]
        if tag == 'B':
            books[f[0]] = f[1]
            urls[f[0]] = f[2]
        else:
            entries.append((no, tag, f))
    raw = {k: norm((rawdir / f'{k}.txt').read_text(errors='ignore')) for k in books}

    files = {p: json.loads(p.read_text()) for p in (ROOT / 'content/cards').glob('*.json')}
    cards = {c['id']: c for d in files.values() for c in d}
    # Bisa dijalankan ulang: cabut hasil peta ini sebelum dipasang lagi.
    for c in cards.values():
        if c.get('doctrine', {}).get('quotes', [{}])[0].get('sourceFile') == f'doktrin-{name}.md':
            del c['doctrine']
    for _, tag, f in entries:
        if tag == 'S':
            for cid in f[4].split():
                if cards.get(cid, {}).get('verification', {}).get('standard') == standard(f[0], f[1]):
                    del cards[cid]['verification']
    today = date.today().isoformat()
    excerpts, done = {}, {}
    for no, tag, f in entries:
        if tag == 'E':
            key, start, end, ids = f
            text = raw[key]
        else:
            src, pasal, start, end, ids = f
            text = (ROOT / 'content/sources' / src).read_text()
            if pasal != '-' and not pasal.startswith('='):
                m = re.search(rf'(?m)^## (?:[^\n]*Pasal )?{pasal}\b[^\n]*\n(.*?)(?=^## |\Z)', text, re.S)
                text = m[1] if m else ''
            text = norm(re.sub(r'(?m)^> ?', '', text))
        a = text.find(start)
        if a >= 0 and text.find(start, a + 1) >= 0 and tag == 'E':
            errors.append(f'{no}: awal kutipan muncul lebih dari sekali ({start[:40]!r})')
        b = text.find(end, a) if a >= 0 else -1
        if b < 0:
            errors.append(f'{no}: jangkar tidak ditemukan ({start[:40]!r} … {end[:30]!r})')
            continue
        quote = text[a:b + len(end)].strip()
        if not 25 <= len(quote) <= MAX:
            errors.append(f'{no}: panjang kutipan {len(quote)}')
            continue
        if ids.startswith('@'):
            excerpts[(key, quote)] = f'{key} {ids[1:]}'
            continue
        for cid in ids.split():
            c = cards.get(cid)
            if c is None:
                errors.append(f'{no}: kartu tidak ada {cid}')
                continue
            if cid in done or c.get('verification'):
                continue
            answer = c['options'][c['answerIndex']]
            kw = words(answer)
            if kw and len(kw & words(quote)) / len(kw) < MIN_OVERLAP:
                continue  # coba kutipan berikutnya; bila tak ada, kartu tetap belum terbukti
            if tag == 'E':
                head = f'{key} {len(excerpts) + 1}' if (key, quote) not in excerpts else excerpts[(key, quote)]
                excerpts[(key, quote)] = head
                c['doctrine'] = {'by': 'AI', 'checkedAt': today, 'standard': books[key][:200],
                                 'quotes': [{'sourceFile': f'doktrin-{name}.md', 'quote': quote}]}
            else:
                c['verification'] = {'by': 'AI', 'checkedAt': today, 'standard': standard(src, pasal),
                                     'quotes': [{'sourceFile': src, 'quote': quote}]}
            c.pop('needsVerification', None) if tag == 'S' else None
            done[cid] = tag

    out = [f'# Kutipan pendek buku ajar ({name.upper()})', '',
           'Kutipan singkat untuk keperluan belajar. Ini pendapat penulis buku (doktrin), bukan peraturan.', '']
    for (key, quote), head in excerpts.items():
        out += [f'## {head}', '', f'> {quote}', '', f'Sumber: {books[key]}. {urls[key]}', '']
    (ROOT / f'content/sources/doktrin-{name}.md').write_text('\n'.join(out))
    for p, d in files.items():
        new = json.dumps(d, ensure_ascii=False, indent=2) + '\n'
        if new != p.read_text() and any(c['id'] in done for c in d):
            p.write_text(new)
    mapped = {i for _, t, f in entries for i in f[-1].split() if not i.startswith('@')}
    left = sorted(i for i in mapped if i in cards and not (cards[i].get('doctrine') or cards[i].get('verification')))
    print('dipetakan tetapi kutipan tidak memuat kunci:', ' '.join(left) or '-')
    print(f"doktrin {sum(t == 'E' for t in done.values())}, peraturan {sum(t == 'S' for t in done.values())}, "
          f"kutipan {len(excerpts)}, galat {len(errors)}")
    for e in errors:
        print(' ', e)


main()
