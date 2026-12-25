# Follow-up Audit Antislop 001: Dans Arcade (2026-12-25)

Pemilik menyetujui perbaikan semua 14 temuan pada 2026-12-25. Status: semua diperbaiki di salinan lokal, belum di-push ke GitHub.

## Perbaikan per nomor

1. **Em dash (R-02)**: semua em dash di `index.html`, `app.js`, `games.js`, `cards.js`, `jqka.js` diganti koma atau titik dua. Judul tab sekarang "Dans Arcade: Cyberpunk Arcade". Grep em dash bersih.
2. **Target sentuh 44px (R-03)**: tombol header, tombol ikon modal, switch Liquid Glass, tombol kontrol game, tombol aksi Remi, dan summary bantuan minimal 44px. Kartu UNO dan Remi di HP selebar 44px. Tab game minimal 52px.
3. **Kontras gradien (R-25)**: gradien tab aktif dan tombol primer digelapkan ke `#d1007d` sampai `#7c3aed`. Teks putih sekarang 5,24:1 dan 5,70:1, lulus WCAG AA.
4. **Label dan landmark (R-39)**: input nama pemain punya label terlihat "Nama pemain" yang terhubung lewat `htmlFor` dan `id`. Baris bawah halaman sekarang elemen `<footer>`.
5. **Script render-blocking (R-40)**: `visual-style.js` dipindah dari head ke akhir body. Logo header memakai `fetchpriority="high"`.
6. **Dosis gradien dan glow (R-01, R-13)**: glow hanya di tab aktif dan tombol primer. Panel, judul, skor, dan stage tidak lagi berpendar.
7. **Grid dobel (R-07)**: grid hanya di body. Stage game polos radial supaya papan dan kartu terbaca.
8. **Eyebrow dan badge (R-09, R-06)**: "THE ARCADE CLUB", kategori "ARCADE / 01", dan kapsul "FREE TO PLAY" dihapus, termasuk data kategori yang tidak terpakai di JS.
9. **Dosis Liquid Glass (R-10)**: blur hanya di panel game dan dialog. Tab, tombol, skor, dan status Remi solid.
10. **CSS musik mati (R-26)**: blok gaya musik, pencarian, album, transport, dan DansTune dihapus dari `style.css` dan `visual-style.css`. Token dasar dan sisa warna sky blue diganti palet cyberpunk, jadi tema bukan lagi sekadar lapisan timpa.
11. **Logo (R-20)**: aset baru `assets/dans-arcade-logo-cyberpunk.svg` dan `assets/dans-arcade-icon-cyberpunk.svg` versi ungu-pink asli. Filter hue-rotate dihapus dari CSS.
12. **Radius (R-11)**: dikunci ke 6px dengan sudut terpotong untuk panel dan tombol, 8px untuk kartu remi dan UNO, pill hanya untuk track switch dan scrollbar.
13. **Copy spesifik (R-16)**: judul menjadi "Delapan game. Satu arena." dengan subjudul menyebut bot dan room dua pemain. Footer menyebut skor tersimpan di browser dan gratis tanpa akun.
14. **DESIGN.md (R-31, R-37, R-21)**: ditambah di root repo berisi token warna, tipografi, radius, dial ENERGY 3 / RHYTHM 2 / MOTION 1, dan alasan satu baris per keputusan, termasuk tema gelap permanen sebagai identitas arcade malam.

## Verifikasi

- `node --check` lulus untuk semua file JS.
- Semua ID yang dirujuk JS ada di `index.html`, tidak ada yang hilang setelah eyebrow dan kategori dihapus.
- Delapan game tetap terdaftar: Dino, Snake, Block Blast, Catur, UNO, Poker, Cangkulan, JQKA.
- Grep bersih untuk em dash, warna sky blue lama `#7dd3fc` dan `#38bdf8`, filter hue-rotate, dan referensi music player di HTML, CSS, dan JS.
- Kurung kurawal dan kurung biasa seimbang di ketiga file CSS.
- Kontras gradien dihitung ulang: putih di `#d1007d` = 5,24:1, putih di `#7c3aed` = 5,70:1.
- Belum terverifikasi: screenshot dan klik langsung di browser, karena unduhan browser headless menunggu persetujuan pemilik dan timeout pada percobaan sebelumnya. Pemilik perlu membuka halaman sekali untuk memastikan tampilan dan tiap tab game, atau menyetujui unduhan browser untuk screenshot.
