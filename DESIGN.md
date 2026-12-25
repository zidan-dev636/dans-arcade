---
name: Dans Arcade Cyberpunk
version: 1
colors:
  bg: "#07030f"
  panel: "#150a24"
  panel-2: "#1d0f33"
  line: "#4c2568"
  pink: "#ff2ea6"
  pink-deep: "#d1007d"
  pink-soft: "#ff7ac8"
  violet: "#7c3aed"
  lavender: "#e9d5ff"
  text: "#fdf4ff"
  muted: "#c4a8d8"
typography:
  display: Orbitron 600/800, uppercase, headings and game tabs only
  body: Rajdhani 500/600/700, 17px desktop, 16px mobile
radius:
  panel-and-controls: 6px with clipped corners
  playing-cards: 8px
  pill: glass switch track and scrollbar only
spacing:
  layout-max: 1180px
  tap-target-min: 44px
motion:
  dial: 1
  rule: hover and press feedback only, no loops, reduced-motion respected
dials:
  energy: 3
  rhythm: 2
  motion: 1
---

# Dans Arcade: keputusan desain

Arah dipilih pemilik pada 2026-12-25: cyberpunk ungu-pink, music player dihapus.
Audit anti-slop mode AFTER ada di `anti-slop/audit-001-2026-12-25.md`.

## Alasan tiap keputusan

- **Ungu-pink di hitam keunguan**: identitas arcade malam yang diminta pemilik, menggantikan sky blue lama supaya Dans Arcade punya warna sendiri yang tidak sama dengan DansTune.
- **Gradien pink ke ungu**: hanya untuk tab game aktif dan tombol primer, karena dua elemen itu yang harus terlihat sebagai pilihan dan aksi utama. Ujung gradien digelapkan ke `#d1007d` dan `#7c3aed` supaya teks putih lulus WCAG AA.
- **Glow**: hanya tab aktif dan tombol primer. Panel, judul, dan skor tidak lagi berpendar supaya hierarki fokusnya jelas.
- **Grid latar**: satu pola grid tipis di body sebagai tekstur arena cyberpunk. Stage game polos radial supaya papan catur, kartu, dan canvas tetap terbaca.
- **Sudut terpotong**: bahasa bentuk cyberpunk untuk panel dan tombol, menggantikan campuran radius lama. Kartu remi dan UNO tetap 8px karena kartu fisik memang membulat.
- **Orbitron**: huruf display bersudut untuk judul dan tab, cocok dengan tema mesin arcade. Rajdhani untuk isi karena tetap terbaca di ukuran kecil dan karakternya teknikal.
- **Tema gelap permanen**: arcade neon memang hidup di gelap, dan pemilik memilih arah ini secara eksplisit. Tidak ada toggle terang karena identitasnya satu, bukan dua tema setengah jadi.
- **Liquid Glass**: efek kaca pilihan pengguna, blur dibatasi ke panel game dan dialog saja. Permukaan lain solid supaya teks tetap kontras.
- **Logo**: aset `dans-arcade-logo-cyberpunk.svg` dan `dans-arcade-icon-cyberpunk.svg` adalah versi ungu-pink asli dari logo lama, bukan filter CSS, supaya warnanya pasti di semua browser.
- **Tanpa eyebrow dan badge**: label kecil di atas judul dan kapsul status dihapus. Nama game di tab dan judul sudah cukup memberi konteks.
- **Copy spesifik**: judul dan footer menyebut isi sebenarnya, sembilan game dan room dua pemain, bukan frasa portal game generik.
- **Target sentuh 44px**: semua tombol, switch, dan kartu di HP memenuhi minimum tap target, termasuk kartu UNO dan Remi selebar 44px.

## Yang tidak boleh kembali

- Music player, panel musik, dan CSS musik mati. Sudah dihapus atas instruksi pemilik.
- Em dash di teks UI dan string game.
- Teks putih di gradien terang di bawah kontras 4,5 banding 1.
- Glow di semua permukaan, grid dobel, eyebrow di atas judul.
- Warna sky blue lama sebagai token dasar.
