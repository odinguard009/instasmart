#!/usr/bin/env python3
"""Ubah teks mentah KUHPerdata (Wikisource) dan KUHP 2023 (OCR) menjadi berkas sumber per pasal.
Pakai: python3 -I scripts/build-book-sources.py <bw.txt> <kuhp.txt> content/sources"""
import re, sys, json

bw_path, kuhp_path, out = sys.argv[1:4]
ROMAN = r'[IVXL]+A?'


def segment(text, first, last, pattern):
    """Potong teks pada kepala pasal yang berurutan. pattern(label) -> regex kepala pasal."""
    marks, pos, n = [], 0, first
    while n <= last:
        hit = None
        for k in range(n, min(n + 4, last + 1)):
            m = re.compile(pattern(str(k))).search(text, pos)
            if m and (hit is None or m.start() < hit[1].start()):
                hit = (str(k), m)
        if hit is None:
            n += 1
            continue
        label, m = hit
        marks.append((label, m.start(), m.end()))
        pos, n = m.end(), int(label) + 1
        misses = 0
        for suf in 'abcdefghijklmnopqrstuvwxyz':  # Pasal 232a, 319b, ...
            s = re.compile(pattern(label + suf)).search(text, pos)
            if not s or s.start() - pos > 4000:
                misses += 1
                if misses > 3:
                    break
                continue
            misses = 0
            marks.append((label + suf, s.start(), s.end()))
            pos = s.end()
    return [(lab, text[e:(marks[i + 1][1] if i + 1 < len(marks) else len(text))].strip()) for i, (lab, _, e) in enumerate(marks)]


def write(name, title, note, arts):
    body = '\n\n'.join(f'## Pasal {a}\n\n{t}' for a, t in arts)
    open(f'{out}/{name}', 'w').write(f'# {title}\n\n> {note}\n\n{body}\n')
    print(name, len(arts), arts[0][0], arts[-1][0])


HEADINGS = {}


def headings(name, arts, pattern):
    out = []
    for i, (_, t) in enumerate(arts[:-1]):
        for m in re.finditer(pattern, t):
            out.append({'pasal': arts[i + 1][0], 'judul': ' '.join(t[m.start():m.start() + 90].split())})
    HEADINGS[name] = out


# KUHPerdata
s = open(bw_path).read()
s = re.sub(r'<span>",\{.*?\]\}\'>', ' ', s)
s = re.sub(r'<span[^>]*>",\{.*?"</span>"\]\}\'>', ' ', s)
s = re.sub(r'\s*\u200b\s*', ' ', s)
s = ' '.join(s.split())
for bad, good in (('Pasal 247 setelah', 'Pasal 247 Setelah'), ('Pasal 29 Dalam garis lurus derajat', 'Pasal 293 Dalam garis lurus derajat'),
                  ('Pasal 516 lstilah', 'Pasal 516 Istilah'), ('{{PUU-pasal|pasal=1122|Bila', 'Pasal 1122 Bila'), ('Pasal 137 Tuntutan-tuntutan yang disebutkan', 'Pasal 1375 Tuntutan-tuntutan yang disebutkan'),
                  ("Pasal 1789' Akan", 'Pasal 1789 Akan'), ('Pasal 1933 bila', 'Pasal 1933 Bila'), ('Pasal 1603m Bagi majikan, yang dipandang', 'Pasal 1603o Bagi majikan, yang dipandang')):
    assert bad in s, bad
    s = s.replace(bad, good)
starts = [s.index('BUKU KESATU ORANG'), s.index('BUKU KEDUA BARANG BAB I'), s.index('BUKU KETIGA PERIKATAN BAB I'), s.index('BUKU KEEMPAT PEMBUKTIAN')]
ends = [s.index('Buku Kesatu', starts[0] + 200000) if 'Buku Kesatu' in s[starts[0] + 200000:starts[1]] else starts[1], starts[2], starts[3], len(s)]
ranges = [(1, 498), (499, 1232), (1233, 1864), (1865, 1993)]
titles = ['Buku Kesatu: Orang', 'Buku Kedua: Barang', 'Buku Ketiga: Perikatan', 'Buku Keempat: Pembuktian dan Kedaluwarsa']
for i, ((a, b), title) in enumerate(zip(ranges, titles)):
    part = s[starts[i]:ends[i]]
    part = re.split(r' Kitab Undang-Undang Hukum Perdata/Buku \w+ - Wikisumber| Buku \w+ Tambah bahasa', part)[0]
    arts = segment(part, a, b, lambda lab: rf'\bPasal {lab} (?=[A-Z("\'<]|\d\.)')
    headings(f'kuhperdata-buku-{i + 1}.md', arts, r'(?:BAGIAN \d+ |BAGIAN [IVX]+ |Bagian (?:Kesatu|Kedua|Ketiga|Keempat|Kelima|Keenam|Ketujuh|Kedelapan|Kesembilan|Kesepuluh) )')
    arts = [(lab, t.split(' Diperoleh dari "')[0].strip()) for lab, t in arts]
    arts = [(lab, re.split(rf' (?:BAB {ROMAN} |BAGIAN \d+ |BAGIAN [IVX]+ |Bagian (?:Kesatu|Kedua|Ketiga|Keempat|Kelima|Keenam|Ketujuh|Kedelapan|Kesembilan|Kesepuluh) )', t)[0].strip()) for lab, t in arts]
    write(f'kuhperdata-buku-{i + 1}.md', f'KUHPerdata (Burgerlijk Wetboek) {title}', 'Teks Wikisource (terjemahan tidak resmi), disalin otomatis; salah salin bisa tersisa. Status berlaku tiap bab dijelaskan di halaman Buku.', arts)

# KUHP 2023 (batang tubuh saja)
lines = open(kuhp_path).read().split('\n')
begin = next(i for i, l in enumerate(lines) if l.strip() == 'BUKU KESATU')
end = next(i for i in range(begin, len(lines)) if re.match(r'\s*PENJELASAN\s*$', lines[i]))
PAGE = re.compile(r'^[-_~ ]*[-_][ ]*\S{1,4}[ ]*[-_][-_~ ]*$')
raws = [l.replace('\x0c', '').strip() for l in lines[begin:end]]
drop = set()
for i, l in enumerate(raws):
    if re.match(r'^SK No', l) or l.startswith('www.peraturan'):
        drop.add(i)
        # kepala halaman sesudahnya berakhir pada nomor halaman; hanya dibuang bila nomor itu dekat
        j = next((j for j in range(i + 1, min(i + 12, len(raws))) if PAGE.match(raws[j])), None)
        if j is not None:
            drop.update(k for k in range(i, j + 1) if not re.match(r'^Pasa', raws[k]))
def head(l):  # kepala pasal hasil OCR: "Pasal2l" -> "Pasal 21"
    m = re.match(r'^Pasa(?:[l1Ii|J\]]|T |7)\s*([0-9lIOoSBzZT ]{1,6})\.?$', l)
    return 'Pasal ' + m[1].translate(str.maketrans('lIOoSBzZT', '110058227', ' ')) if m else l


keep = []
for i, l in enumerate(raws):
    if i in drop or not l or PAGE.match(l) or (len(l) < 50 and re.search(r'(PRESIDEN|FRESIDEN|REPUBLIK|REPUBUK|REPIIBUK|INDONESIA$)', l) and l.upper() == l) or (len(l) < 40 and re.search(r'\.\s?\.\s?\.$', l)):
        continue
    l = head(l)
    if not l.startswith('Pasal '):
        l = l.replace('(l)', '(1)').replace('l2l', '(2)').replace('(21', '(2)').replace('l2)', '(2)').replace('(s)', '(5)').replace('(a)', '(4)' if re.match(r'^\(a\) [A-Z]', l) else '(a)')
    keep.append(l)
k = '\n'.join(keep)
for bad, good in (('Setiap Orang\nKorporasi.\nPasal 145\nadalah orang perseorangan, termasuk', 'Pasal 145\nSetiap Orang adalah orang perseorangan, termasuk Korporasi.'), ("\n' Pasal 394\n", '\nPasal 394\n')):
    assert bad in k, bad
    k = k.replace(bad, good)
for bad, good in (('Dalarn', 'Dalam'), ('dalarn', 'dalam'), ('ancarnan', 'ancaman'), ('Ancarnan', 'Ancaman'), ('ser€rngan', 'serangan'), ('arnan ', 'aman '), ('tqiuan', 'tujuan'),
                  ('tqjuh', 'tujuh'), ('T\\ra', 'Tua'), ('Ttra', 'Tua'), ('dapat dipertan ggun gj awabkan', 'dapat dipertanggungjawabkan'), ('Permufalatan', 'Permufakatan'),
                  ('Pertanggunglawaban', 'Pertanggungjawaban'), ('pertanggungiawaban', 'pertanggungjawaban'), ('Baglan', 'Bagian'), ('Ketentuan p na ', 'Ketentuan pidana '), ('O0O', '000'), ('.00O,0O', '.000,00'), ('.O00', '.000'), (',0O', ',00')):
    k = k.replace(bad, good)
# salah baca OCR yang berulang: kategori denda dan nomor ayat
for pat, good in ((r'kategori IIL\b', 'kategori III'), (r'kategori IL\b', 'kategori II'), (r'kategori VIL\b', 'kategori VII'), (r'kategori VL\b', 'kategori VI'),
                  (r'\bl3l\b', '(3)'), (r'\bl4l\b', '(4)'), (r'\bl5l\b', '(5)'), (r'\(41(?= )', '(4)'), (r'\(31(?= )', '(3)'), (r'\(s1(?= )', '(5)')):
    k = re.sub(pat, good, k)
arts = segment(k, 1, 624, lambda lab: rf'(?m)^Pasal ?{lab}$')
headings('kuhp-2023-lengkap.md', arts, r'(?m)^(?:[Bg]a ?gian |Bagran |Par[la]?gra[lf]|Paragrad|agral ).*(?:\n.*)?')
arts = [(lab, ' '.join(re.split(rf'\n(?:BAB [IVXL]+|BUKU |[Bg]a ?gian |Bagran |Par[la]?gra[lf] ?\d?|Paragrad|agral |I? ?TINDAK PIDANA TERHADAP)', t)[0].split()).replace('- ', '-')) for lab, t in arts]
arts = [(lab, re.sub(r'(?<=[.;,])(?: (?:[a-z]|\(1\)(?: l2t)?))+$', '', t)) for lab, t in arts]
# Pasal 331 terselip di tengah Pasal 332 pada tata letak naskah pindaian
byno = dict(arts)
m = re.search(r' Pasal 331 (Setiap Orang .*?kategori II\.)', byno['332'])
byno['331'], byno['332'] = m[1], byno['332'].replace(m[0], '')
byno['624'] = re.split(r' (?:Disahkan|Diundangkan|Agar setiap)', byno['624'])[0]
arts = sorted(byno.items(), key=lambda x: (int(re.sub('[a-z]', '', x[0])), x[0]))
write('kuhp-2023-lengkap.md', 'UU 1/2023 (KUHP Nasional) batang tubuh', 'Teks OCR naskah salinan UU 1/2023, dibersihkan otomatis; salah baca bisa tersisa. Perubahan oleh UU 1/2026 TIDAK termasuk di berkas ini.', arts)

def suspicious(arts):
    out = []
    for lab, t in arts:
        nums = [int(x) for x in re.findall(r'(?:^|[.;:] )\((\d{1,2})\) (?=[A-Z])', t)]
        why = ('pendek' if len(t) < 60 else '') + (' ujung' if not re.search(r'[.;:]$', t) else '') + (' ayat ' + str(nums) if nums and nums != list(range(1, len(nums) + 1)) else '')
        if why:
            out.append((lab, why.strip(), t[-60:]))
    return out


have = {a for a, _ in arts}
print('KUHP hilang:', [n for n in range(1, 625) if str(n) not in have])
for row in suspicious(arts):
    print('  periksa', row)

# Perubahan KUHP oleh UU 1/2026: rumusan baru per pasal
if len(sys.argv) > 4:
    t = open(sys.argv[4]).read()
    t = re.sub(r'hlm\. \d+( OCR)?', ' ', t)
    t = ' '.join(t.split()).replace('(2t', '(2)').replace('(l)', '(1)').replace('( 1)', '(1)')
    body = t[t.index('Ketentuan ayat (3) dan ayat (5) Pasal 3 diubah'):]
    arts = {}
    for chunk in body.split('#### Pasal ')[1:]:
        lab, _, new = chunk.partition(' ')
        if not re.fullmatch(r'\d+[A-Z]?', lab) or int(re.sub('[A-Z]', '', lab)) > 624 or lab in arts:
            continue
        new = re.split(r' \d{1,2}\. (?=(?:Ketentuan|Di antara|Penjelasan|Pasal \d+))| Pasal II\b| BAB [IVXL]+ ', new)[0]
        arts[lab] = new.strip()[:9000]
    write('uu-1-2026-kuhp-lengkap.md', 'UU 1/2026: rumusan baru pasal KUHP yang diubah', 'Teks OCR salinan pihak ketiga (regulasiair.com), bukan naskah resmi; salah baca bisa tersisa.', sorted(arts.items(), key=lambda x: int(re.sub('[A-Z]', '', x[0]))))

json.dump(HEADINGS, open(f'{out}/judul-bagian.json', 'w'), ensure_ascii=False, indent=1)
