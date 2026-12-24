#!/usr/bin/env python3
"""content/books-src/*.txt -> content/books/*.json + content/cards/*-buku.json.
Format baris: "== id | kitab | urut | judul | sumber | catatan", "@ id-bab | no | judul | dari | sampai",
"S status", "R ringkasan", "P pasal | teks | jangkar", "D teks | rujukan", "C contoh",
"Q pasal | jangkar | pertanyaan | kunci | salah | salah | salah".
Jangkar = awal kutipan di dalam pasal (boleh "awal~akhir"); kutipan diambil verbatim dari sumber."""
import glob, json, random, re, collections

AMEND = 'uu-1-2026-kuhp-lengkap.md'
TOPIC = {'kuhp-1': ('pidana', 'asas-umum'), 'kuhp-2': ('pidana', 'pemidanaan'), 'kuhper-1': ('perdata', 'orang-benda'),
         'kuhper-2': ('perdata', 'orang-benda'), 'kuhper-3': ('perdata', 'perjanjian'), 'kuhper-4': ('perdata', 'bukti-daluwarsa')}
cache = {}


def articles(name):
    if name not in cache:
        s = open(f'content/sources/{name}').read()
        cache[name] = {p.split('\n', 1)[0]: p.split('\n', 1)[1].strip() for p in re.split(r'(?m)^## Pasal ', s)[1:]}
    return cache[name]


def norm(t):
    return ' '.join(t.split())


def cite(source, pasal, anchor, limit=520):
    """(berkas, kutipan verbatim) untuk pasal; pasal yang diubah UU 1/2026 diambil dari rumusan barunya."""
    name = source
    if source.startswith('kuhp') and pasal in articles(AMEND):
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
    if len(quote) > 790 or len(quote) < 25:
        raise ValueError(f'panjang kutipan {len(quote)}: {name} Pasal {pasal} {anchor!r} :: {quote[:200]}')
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
    return f'KUH Perdata Pasal {pasal}'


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
                    chap['status'] = rest
                elif tag == 'R':
                    chap['ringkasan'] = rest
                elif tag == 'C':
                    chap['contoh'] = rest
                elif tag == 'D':
                    chap['pokok'].append({'teks': f[0], 'rujukan': f[1]})
                elif tag == 'P':
                    name, quote = cite(book['sumber'], f[0], f[2] if len(f) > 2 else '')
                    point = {'pasal': f[0], 'teks': f[1], 'kutipan': quote}
                    if name != book['sumber']:
                        point['sumber'] = name
                    chap['pokok'].append(point)
                elif tag == 'Q':
                    pasal, anchor, q, key, wrong = f[0], f[1], f[2], f[3], f[4:]
                    assert len(wrong) == 3, 'perlu 3 pengecoh'
                    name, quote = cite(book['sumber'], pasal, anchor, 700)
                    topic, sub = TOPIC[book['id']]
                    cid = f"{topic}-bk-{chap['id']}-{len(chap['latihan']) + 1}"
                    opts = [key] + wrong
                    random.Random(cid).shuffle(opts)
                    score = overlap(key, quote)
                    if score < 0.6:
                        errors.append(f'{path}:{n}: kunci hanya {score:.0%} di kutipan: {key!r} :: {quote[:300]}')
                    reference = ref(book['id'], pasal, name)
                    cards[topic].append({
                        'id': cid, 'type': 'quiz', 'topicId': topic, 'subTopicId': sub, 'account': accounts[topic],
                        'question': q, 'options': opts, 'answerIndex': opts.index(key),
                        'explanation': (f'{reference}: {quote}')[:497] + ('…' if len(f'{reference}: {quote}') > 497 else ''),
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
        kitab = 'kuhper' if re.search(r'KUH ?Per|Burgerlijk|KUH Perdata', text) else 'kuhp' if re.search(r'UU 1/2023|KUHP (Nasional|Baru)', text) else None
        m = re.search(r'Pasal (\d+)', text)
        if not kitab or not m:
            continue
        for book in books:
            if book['id'].startswith(kitab + '-'):
                for chap in book['bab']:
                    if 'dari' in chap and num(chap['dari'])[0] <= int(m[1]) <= num(chap['sampai'])[0]:
                        chap['latihan'].append(c['id'])
    for e in errors:
        print(e)
    for book in books:
        json.dump(book, open(f"content/books/{book['id']}.json", 'w'), ensure_ascii=False, indent=2)
    for topic, items in cards.items():
        open(f'content/cards/{topic}-buku.json', 'w').write(json.dumps(items, ensure_ascii=False, indent=2) + '\n')
    print('bab', sum(len(b['bab']) for b in books), 'soal baru', sum(map(len, cards.values())), 'galat', len(errors))


main()
