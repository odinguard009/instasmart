#!/usr/bin/env python3
"""content/books-src/*.txt -> content/books/*.json + content/cards/*-buku.json.
Format baris: "== id | kitab | urut | judul | sumber | catatan", "@ id-bab | no | judul | dari | sampai",
"S status", "R ringkasan", "P pasal | teks | jangkar", "D teks | rujukan", "C contoh",
"Q pasal | jangkar | pertanyaan | kunci | salah | salah | salah".
Buku doktrin (tanpa sumber di "=="): "K teks | id-kartu" (kutipan diambil dari kartu itu), "M teks | nama" (kutipan
"## nama" di doktrin-<id>.md), "P pasal | teks | jangkar | berkas" (bunyi pasal), "L id id ..." (soal latihan).
Jangkar = awal kutipan di dalam pasal (boleh "awal~akhir"); kutipan diambil verbatim dari sumber."""
import glob, json, random, re, collections

AMEND = 'uu-1-2026-kuhp-lengkap.md'
TOPIC = {'kuhp-1': ('pidana', 'asas-umum'), 'kuhp-2': ('pidana', 'tindak-pidana'), 'kuhper-1': ('perdata', 'orang-benda'),
         'kuhper-2': ('perdata', 'orang-benda'), 'kuhper-3': ('perdata', 'perjanjian'), 'kuhper-4': ('perdata', 'bukti-daluwarsa')}
cache = {}


def articles(name):
    if name not in cache:
        s = open(f'content/sources/{name}').read()
        cache[name] = {p.split('\n', 1)[0]: p.split('\n', 1)[1].strip() for p in re.split(r'(?m)^## Pasal ', s)[1:]}
    return cache[name]


def norm(t):
    return ' '.join(t.split())


DELETED = {'615', '616'}  # dihapus oleh UU 1/2026
STRUCK = {'240', '241'}  # dibatalkan MK 282/PUU-XXIII/2025: tidak boleh jadi pokok atau soal
# rumusan yang dibatalkan sebagian: kutipan yang memuat penggalan ini ditolak
STRUCK_PART = {'220': 'hanya dapat dituntut berdasarkan aduan', '237': 'menggunakan lambang negara untuk keperluan'}
MK_NOTE = {'220': 'Pasal 220 ayat (1) dimaknai lain oleh MK 275/PUU-XXIII/2025', '237': 'Pasal 237 huruf c dibatalkan MK 27/PUU-XXIV/2026',
           '240': 'Pasal 240 dibatalkan MK 282/PUU-XXIII/2025', '241': 'Pasal 241 dibatalkan MK 282/PUU-XXIII/2025'}


def numbers(t):
    t = re.sub(r'(?<=[0-9OlI.])O|O(?=[0-9O])', '0', t)
    t = re.sub(r'(?<![A-Za-z])[lI](?=\s*/\s*[3l])', '1', t)
    return set(re.findall(r'\d+', t))


def cite(source, pasal, anchor, limit=520):
    """(berkas, kutipan verbatim) untuk pasal; pasal yang diubah UU 1/2026 diambil dari rumusan barunya."""
    name = source
    if source.startswith('kuhp-') and pasal in DELETED:
        raise ValueError(f'Pasal {pasal} sudah dihapus UU 1/2026')
    if source.startswith('kuhp-') and pasal in STRUCK:
        raise ValueError(f'Pasal {pasal} sudah dibatalkan MK')
    if source.startswith('kuhp-') and pasal in articles(AMEND):
        name = AMEND
    text = norm(articles(name)[pasal])
    start_phrase, _, end_phrase = anchor.partition('~')
    i = 0
    if start_phrase:
        i = text.lower().find(start_phrase.lower())
        if i < 0:
            raise ValueError(f'jangkar tidak ada: {name} Pasal {pasal}: {start_phrase!r} :: {text[:400]}')
    if end_phrase:
        j = text.lower().find(end_phrase.lower(), i)
        if j < 0:
            raise ValueError(f'jangkar akhir tidak ada: {name} Pasal {pasal}: {end_phrase!r} :: {text[i:i+500]}')
        quote = text[i:j + len(end_phrase)]
    else:
        quote = text[i:]
        if len(quote) > limit:
            cut = max(quote.rfind(c, 120, limit) for c in ('. ', '; '))
            quote = quote[:cut + 1] if cut > 0 else quote[:quote.rfind(' ', 0, limit)]
    # jangan berakhir pada huruf rincian yang menggantung ("...; c.")
    quote = re.sub(r'(?:[ ;,]+(?:dan|atau|dan/atau)?)? [a-z0-9]{1,2}\.$', '', quote) if re.search(r'[;:] [a-z0-9]{1,2}\.$', quote) else quote
    if len(quote) > 790 or len(quote) < 25:
        raise ValueError(f'panjang kutipan {len(quote)}: {name} Pasal {pasal} {anchor!r} :: {quote[:200]}')
    if source.startswith('kuhp-') and pasal in STRUCK_PART and STRUCK_PART[pasal] in quote:
        raise ValueError(f'kutipan Pasal {pasal} memuat rumusan yang dibatalkan MK')
    return name, quote


ALIAS = [(r'\b(dewan perwakilan rakyat|dpr)\b', 'dpr'), (r'\b(mahkamah agung|ma)\b', 'mahkamahagung')]


def words(t):
    t = t.lower()
    for a, b in ALIAS:
        t = re.sub(a, b, t)
    return set(re.findall(r'[a-z0-9]{3,}', t))


def overlap(key, quote):
    k = words(key)
    return len(k & words(quote)) / len(k) if k else 1


def ref(book_id, pasal, name):
    if book_id.startswith('kuhp-'):
        return f'UU 1/2023 (KUHP) Pasal {pasal}' + (' jo UU 1/2026' if name == AMEND else '')
    return f'KUH Perdata Pasal {pasal}'  # nomor asli BW


PENJELASAN = ('48', '433', '458', '466')  # hanya penjelasannya yang diubah UU 1/2026


def num(p):
    return (int(re.match(r'\d+', p)[0]), p)


def main():
    books, cards, errors = [], collections.defaultdict(list), []
    accounts = {}
    existing = []
    for f in glob.glob('content/cards/*.json'):
        if f.endswith('-buku.json'):
            continue
        for c in json.load(open(f)):
            accounts.setdefault(c['topicId'], c['account'])
            existing.append(c)
    for path in sorted(glob.glob('content/books-src/*.txt')):
        book = chap = None
        for n, line in enumerate(open(path), 1):
            line = line.strip()
            if not line:
                continue
            tag, rest = line.split(' ', 1)
            f = [x.strip() for x in re.split(r'\s*\|\s*', rest)]
            try:
                if tag == '==':
                    book = {'id': f[0], 'kitab': f[1], 'urut': int(f[2]), 'judul': f[3], 'sumber': f[4], 'catatan': f[5], 'bab': []}
                    if not f[4] or f[4] == '-':
                        del book['sumber']
                    books.append(book)
                elif tag == '@':
                    chap = {'id': f[0], 'no': f[1], 'judul': f[2], 'ringkasan': '', 'pokok': [], 'latihan': []}
                    if len(f) > 3:
                        chap['dari'], chap['sampai'] = f[3], f[4]
                    book['bab'].append(chap)
                elif tag == 'S':
                    chap['status'] = f[0]
                    for basis in (' | '.join(f[1:]).split(' ;; ') if f[1:] else []):
                        src, pasal, anchor, label = [x.strip() for x in basis.split('|')]
                        entry = {'sumber': src, 'label': label, 'kutipan': ''}
                        if pasal == '-':
                            text = norm(open(f'content/sources/{src}').read())
                            start, _, end = anchor.partition('~')
                            i = text.index(start)
                            entry['kutipan'] = text[i:text.index(end, i) + len(end)]
                        else:
                            entry['sumber'], entry['kutipan'] = cite(src, pasal, anchor)
                            entry['pasal'] = pasal
                        chap.setdefault('dasarStatus', []).append(entry)
                elif tag == 'R':
                    chap['ringkasan'] = rest
                elif tag == 'C':
                    chap['contoh'] = rest
                elif tag == 'K':
                    c = next((c for c in existing if c['id'] == f[1]), None)
                    proof = c and c.get('doctrine')
                    if not proof:  # bunyi peraturan memakai tag P, bukan "menurut penulis"
                        raise ValueError(f'kartu tanpa kutipan doktrin: {f[1]}')
                    quote = proof['quotes'][0]
                    chap['pokok'].append({'teks': f[0], 'kutipan': quote['quote'], 'sumber': quote['sourceFile'], 'sitasi': proof['standard']})
                elif tag == 'M':
                    name = f"doktrin-{book['id']}.md"
                    m = re.search(rf"(?m)^## {re.escape(f[1])}\n\n> (.*)\n\nSumber: (.*?)\. http", open(f'content/sources/{name}').read())
                    chap['pokok'].append({'teks': f[0], 'kutipan': m[1], 'sumber': name, 'sitasi': m[2]})
                elif tag == 'L':
                    by_id = {c['id']: c for c in existing}
                    for cid in rest.split():
                        if not (by_id.get(cid, {}).get('doctrine') or by_id.get(cid, {}).get('verification')):
                            raise ValueError(f'soal latihan belum terbukti: {cid}')
                        chap['latihan'].append(cid)
                elif tag == 'D':
                    chap['pokok'].append({'teks': f[0], 'rujukan': f[1]})
                elif tag == 'P':
                    source = f[3] if len(f) > 3 else book['sumber']
                    name, quote = cite(source, f[0], f[2] if len(f) > 2 else '')
                    point = {'pasal': f[0], 'teks': f[1], 'kutipan': quote}
                    if name != book.get('sumber'):
                        point['sumber'] = name
                    chap['pokok'].append(point)
                    hilang = numbers(re.sub(r'(Pasal|ayat|UU)\s*\(?[\d/]+\)?', '', f[1])) - numbers(quote)
                    if book['id'].startswith('kuhp-') and hilang:
                        errors.append(f'{path}:{n}: angka {sorted(hilang)} tidak ada di kutipan Pasal {f[0]}')
                    if len(f[1]) < 35 or f[1].startswith('Pengertian'):
                        raise ValueError(f'pokok hanya label, jelaskan isinya: {f[1]!r}')
                elif tag == 'Q' and book['id'] not in TOPIC:
                    raise ValueError('buku tanpa TOPIC memakai L, bukan Q')
                elif tag == 'Q':
                    pasal, anchor, q, key, wrong = f[0], f[1], f[2], f[3], f[4:7]
                    source = f[7] if len(f) > 7 else book['sumber']  # field ke-8: berkas sumber lain (mis. putusan MK)
                    assert len(wrong) == 3, 'perlu 3 pengecoh'
                    name, quote = cite(source, pasal, anchor, 700)
                    topic, sub = TOPIC[book['id']]
                    cid = f"{topic}-bk-{chap['id']}-{len(chap['latihan']) + 1}"
                    opts = [key] + wrong
                    random.Random(cid).shuffle(opts)
                    score = overlap(key, quote)
                    if score < 0.6:
                        errors.append(f'{path}:{n}: kunci hanya {score:.0%} di kutipan: {key!r} :: {quote[:300]}')
                    law = 'UU 1/2023' if book['id'].startswith('kuhp-') else 'KUH Perdata'
                    reference = f'Putusan MK atas Pasal {pasal.split()[0]} {law}' if name.startswith('mk-') else ref(book['id'], pasal, name)
                    cards[topic].append({
                        'id': cid, 'type': 'quiz', 'topicId': topic, 'subTopicId': sub, 'account': accounts[topic],
                        'question': q, 'options': opts, 'answerIndex': opts.index(key),
                        'explanation': (f'{reference}: {quote.removeprefix("> ")}')[:497] + ('…' if len(f'{reference}: {quote.removeprefix("> ")}') > 497 else ''),
                        'source': {'title': 'UU 1/2023 tentang KUHP' if book['id'].startswith('kuhp-') else 'Kitab Undang-Undang Hukum Perdata', 'reference': reference},
                        'status': 'draft', 'createdAt': '2026-12-24',
                        'verification': {'by': 'AI', 'checkedAt': '2026-12-24', 'standard': reference, 'quotes': [{'sourceFile': name, 'quote': quote}]},
                    })
                    chap['latihan'].append(cid)
                else:
                    raise ValueError('tag tidak dikenal ' + tag)
            except Exception as e:  # kumpulkan semua kesalahan dulu
                errors.append(f'{path}:{n}: {e}')
    # kartu lama yang terbukti ikut masuk latihan bab sesuai nomor pasalnya
    for c in existing:
        v = c.get('verification')
        if c['type'] != 'quiz' or not v or c.get('needsVerification'):
            continue
        text = v['standard'] + ' ' + c['source'].get('reference', '')
        # hanya nomor pasal yang menempel pada nama kitabnya
        kitab = None
        for name, law in (('kuhper', r'(?:KUH ?Perdata|KUHPer|Burgerlijk Wetboek|BW)'), ('kuhp', r'(?:UU 1/2023|UU (?:No\.|Nomor) 1 Tahun 2023|KUHP (?:Nasional|Baru))')):
            m = re.search(law + r'(?: \(KUHP\))?(?: \([^)]*\))?,? Pasal (\d+)', text) or re.search(r'Pasal (\d+)(?: ayat \(\d+\))?(?: huruf [a-z])? ' + law + r'(?![A-Za-z])', text)
            if m:
                kitab = name
                break
        if not kitab:
            continue
        for book in books:
            if book['id'].startswith(kitab + '-'):
                for chap in book['bab']:
                    if 'dari' in chap and num(chap['dari'])[0] <= int(m[1]) <= num(chap['sampai'])[0]:
                        chap['latihan'].append(c['id'])
    for book in books:
        if not book['id'].startswith('kuhp-'):
            continue
        for chap in book['bab']:
            low, high = num(chap['dari'])[0], num(chap['sampai'])[0]
            inside = lambda p: low <= num(p)[0] <= high
            changed = sorted({p for p in list(articles(AMEND)) if inside(p)}, key=num)
            notes = [f"Diubah UU 1/2026: Pasal {', '.join(changed)}."] if changed else ['Tidak ada pasal dalam bab ini yang rumusannya diubah UU 1/2026.']
            gone = sorted((p for p in DELETED if inside(p)), key=num)
            if gone:
                notes.append(f"Dihapus: Pasal {', '.join(gone)}.")
            explain = [p for p in PENJELASAN if inside(p)]
            if explain:
                notes.append(f"Hanya penjelasan yang diubah: Pasal {', '.join(explain)}.")
            if book['id'] != 'kuhp-1':
                notes += [f'{t}.' for p, t in MK_NOTE.items() if inside(p)]
            chap['status'] = ' '.join([chap.get('status', '')] + notes).strip()
    keys = [c for items in cards.values() for c in items]
    conf = open('src/config/tryout.ts').read()
    filler = re.compile(re.search(r'fillerTail: /(.*)/i,', conf)[1], re.I)
    old = re.compile(re.search(r'excludedWording: /(.*)/i,', conf)[1], re.I)
    for c in keys:
        if any(filler.search(o) for i, o in enumerate(c['options']) if i != c['answerIndex']) or old.search(' '.join([c['question'], *c['options'], c['explanation']])):
            errors.append(f"{c['id']}: tersaring dari latihan (pengecoh tempelan atau peraturan lama): {c['question']!r}")
    for c in keys:
        key = c['options'][c['answerIndex']]
        k, stem = words(key), words(c['question'])
        if len(k) >= 2 and len(k & stem) / len(k) >= 0.8:
            errors.append(f"{c['id']}: kunci terbaca dari pertanyaan: {key!r}")
    longest = sum(len(c['options'][c['answerIndex']]) > max(len(o) for o in c['options'] if o != c['options'][c['answerIndex']]) for c in keys)
    print(f'kunci = opsi terpanjang: {longest}/{len(keys)}')
    if keys and longest / len(keys) > 0.3:
        errors.append('terlalu banyak kunci yang menjadi opsi terpanjang')
    for e in errors:
        print(e)
    for book in books:
        json.dump(book, open(f"content/books/{book['id']}.json", 'w'), ensure_ascii=False, indent=2)
    for topic, items in cards.items():
        open(f'content/cards/{topic}-buku.json', 'w').write(json.dumps(items, ensure_ascii=False, indent=2) + '\n')
    print('bab', sum(len(b['bab']) for b in books), 'soal baru', sum(map(len, cards.values())), 'galat', len(errors))


main()
