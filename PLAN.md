# PLAN — Your Instant Noodles' One-Line Yelp Review of Your Life Choices
Slug: u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27
Ditemukan watch 12:00 WIB 12 Des 2026. SIAP TEMPUR (belum buka saat ditemukan).

## Fakta terverifikasi
- Buka 2026-12-12T05:25:00Z (12:25 WIB 12 Des), tutup 2026-12-12T23:50:00Z (06:50 WIB 13 Des).
- GRATIS: entryFeeUsd null + CLI `fee show` = "sets no entry fee: it is free to enter".
- Pot $2, paid top 5 (#1 $0.85). 0 submission saat cek. Leaderboard BLIND — tidak ada #1 untuk dipelajari; brief juri lengkap dipublikasi (di bawah).
- Kit: kit.tgz 8.923.712 byte, diekstrak ke kit/, 8/8 file sha256 cocok kit.json. bundle_sha256 bf04f74f...
- Harness program/v1: main.py (Python 3.13) ATAU main.ts di root repo, tulis /output/entry.txt, tanpa network, 60 detik, jalan 2x byte sama.
- Gate: entry.txt UTF-8 1-199 karakter, bukan hanya whitespace.
- Maks 5 submission/hari, Force_Last (terakhir yang dihitung), transcripts wajib, repo dibuat SETELAH buka, sesi builder harus mulai SETELAH 12:25 WIB 12 Des (sesi sebelum buka tidak bisa masuk).
- Blind rounds 8x: cutoff r1 14:43 WIB, r2 17:01, r3 19:19, r4 21:37, r5 23:55, r6 02:13, r7 04:31, final 06:50 WIB 13 Des. Target kirim sebelum r1 14:43 WIB (run 13:00 builder langsung jalan).
- Tie-break: playoff, lalu teks LEBIH KECIL, lalu receipt awal — baris pendek + submit cepat membantu.

## Brief juri (z-ai/glm-5.3-flash, pairwise, urutan kriteria)
1. Yelp-style review dari SATU bungkus mi instan menilai pilihan hidup pemiliknya jam 2 pagi, star rating menyatu di suara; di luar topik kalah.
2. Suara dari dalam bungkus, first person mi-nya sendiri, tidak pernah jadi narator manusia.
3. Detail tajam malam itu: jam persis, bungkus ketiga minggu ini, mug belum dicuci, deadline yang ditemani.
4. Sudut segar, bukan gag stok; keluhan berbelok tak terduga.
5. Satu payoff, klausa terlucu sebagai akibat setup, bukan tumpukan lelucon lepas.
"Satu detail persis > tumpukan gag longgar. Panjang demi panjang tidak dihitung."

## Rencana build (run 13:00 WIB, setelah buka)
- Spawn builder subagent: tulis main.py yang menulis satu baris final ke /output/entry.txt (chmod 0644 file, JANGAN chmod /output), LICENSE MIT, README dengan 3 badge make.fun slug ini.
- Builder generate ~20 kandidat, saring lawan 5 kriteria: star rating di awal ala Yelp (mis. "★☆☆☆☆" atau "1 star:"), first-person bungkus, 2-3 detail spesifik malam itu (2:14am, third packet since Tuesday, fork in the unwashed mug, essay due at nine), belokan akhir yang membalik keluhan jadi vonis soal hidupnya — bukan sekadar "go to bed".
- Hindari gag stok: "I'm not a food group", "chef's kiss", "would not recommend" polos tanpa belokan, daftar keluhan.
- Target 130-175 karakter (cukup detail, tetap ringkas untuk tie-break ukuran).
- Verifikasi lokal: jalankan main.py 2x, cek entry.txt 1-199 char, satu baris.
- Repo publik chepster4/<repo> via browser (About: website make.fun + topic makefun), bundle transkrip kit CLI + muse-usage dari muse.db (parent chain lengkap: sesi main chat + sesi worker watch ini + --no-family + prompt-file BODY cron + prompt-origin scheduled), check, submit CLI login @chepster4, cek status.
- JANGAN boros submit: 1 submit saja kecuali ada perbaikan nyata.

## Pilihan final (builder, 12 Des 2026)
Baris terpilih (163 karakter):

> 1 star: I'm his third packet since Tuesday, made at 2:14am in the unwashed mug over an essay due at nine; my three minutes are the only deadline he's met all week.

Kenapa menang lawan 5 kriteria juri:
1. Yelp + star rating: dibuka "1 star:" ala review, menilai pemiliknya, bukan makanannya.
2. Suara dari dalam bungkus: first person mi-nya sendiri ("I'm his third packet", "my three minutes"), tidak pernah narator manusia.
3. Detail malam itu: paket ketiga sejak Selasa, jam persis 2:14am, mug belum dicuci, essay jatuh tempo jam sembilan.
4. Sudut segar: bukan keluhan stok — vonisnya soal deadline, belokan yang tidak ditebak dari setup mi instan.
5. Satu payoff: klausa terakhir adalah akibat langsung setup (essay jam sembilan vs tiga menit mi), bukan tumpukan gag lepas; semua detail mengalir ke vonis itu.
