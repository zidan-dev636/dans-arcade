# Dans Arcade
Portal mini-game berbahasa Indonesia dengan dark mode, aksen sky blue, dan pemutar YouTube. Dibangun dari awal dengan HTML, CSS, JavaScript tanpa framework.

## Jalankan lokal
Ekstrak ZIP. Buka terminal di folder berisi index.html, lalu jalankan `python -m http.server 8000` (Python 3). Buka http://localhost:8000. Game tidak membutuhkan paket npm atau database. YouTube dan room memerlukan koneksi internet. Pencarian YouTube internal hanya tersedia jika endpoint API dijalankan.

## Deploy ke Vercel
1. Unggah isi folder proyek ke repository GitHub.
2. Import repository pada Vercel, pilih Framework Preset **Other**.
3. Biarkan Build Command dan Output Directory default/kosong. Root Directory adalah folder yang berisi index.html dan api/.
4. Untuk pencarian musik, aktifkan YouTube Data API v3 pada Google Cloud, buat API key, batasi key untuk YouTube Data API v3, lalu di Vercel > Settings > Environment Variables tambahkan `YOUTUBE_API_KEY`. Redeploy. Jangan masukkan key ke JavaScript frontend.
5. Deploy. Tanpa API key, tempel URL video YouTube langsung untuk pemutar, atau buka pencarian YouTube eksternal. Hanya video yang diizinkan di-embed yang bisa diputar. Pemutar resmi YouTube tetap terlihat.

## Fitur
- Dino Runner, Snake, Block Blast (klik/drag), Catur (bot, dua pemain lokal, room), UNO (bot dan room dua pemain dengan aturan sederhana).
- Nama pemain, skor terbaik dan papan peringkat lokal melalui localStorage. Tidak ada leaderboard global atau akun cloud.
- Room dua pemain menggunakan PeerJS CDN dan layanan signaling publik. Kedua pemain membuka game yang sama; satu membuat room lalu teman memasukkan kode. Koneksi bergantung pada jaringan/WebRTC; layanan ini belum diuji end-to-end. Room bersifat sementara, bukan server kompetitif dan state dipercaya dari lawan. Tidak untuk pertandingan resmi.
- YouTube IFrame API, kontrol play/pause, volume, seek, repeat, previous/next dari hasil pencarian.
- Responsif, kontrol keyboard/touch, layar penuh (jika didukung browser).
- Catur: skak/skakmat, stalemate, rokade, en passant, promosi, aturan 50 langkah; belum mendukung klaim pengulangan tiga kali. UNO versi dua pemain: tidak ada challenge +4 atau pilihan memainkan kartu yang baru ditarik; setelah menarik kartu giliran berpindah.

## Pengujian
Sintaks JS diperiksa dengan Node. Smoke test Chromium menggunakan HTML/CSS/JS yang disisipkan dari sumber lokal: navigasi dan aksi dasar kelima game, profil, papan peringkat, viewport 390px. Pengujian chess perft awal: 20, 400, 8902 langkah pada kedalaman 1–3. Integrasi YouTube, PeerJS dan deployment Vercel belum diuji langsung karena jaringan lingkungan pengujian dibatasi. Storage persisten pada origin HTTP tidak diuji di smoke test inline.

## Ubah desain
`style.css`: variabel warna di :root. `index.html`: nama brand, metadata, layout. `games.js`: logika permainan. `app.js`: profil, skor, room, pemutar musik. `api/search.js`: API pencarian YouTube server-side.


### Snake tanpa dinding
Ular yang melewati tepi arena akan muncul di sisi berlawanan (wrap-around). Tabrakan dengan tubuh sendiri tetap mengakhiri permainan.

## Game kartu tambahan
- Poker Texas Hold’em: mode latihan heads-up melawan satu bot, fixed-limit sederhana (satu bet per street tanpa re-raise), chip virtual gratis tanpa nilai uang, check/bet/call/fold, penilaian lima kartu terbaik dari tujuh kartu, dan statistik hand selama sesi.
- Remi Cangkulan: satu pemain melawan tiga bot, tujuh kartu awal, mengikuti bunga, mencangkul hingga bunga cocok, mengambil kartu meja jika deck habis, pemenang putaran membuka putaran baru. Versi ini berakhir saat pemain pertama menghabiskan kartu. Referensi aturan: https://indoboardgames.com/cara-main/cangkulan (variasi akhir permainan dijelaskan di dalam game).
- Kedua game dapat dimainkan tanpa API key atau koneksi multiplayer. Skor game kartu tidak masuk papan peringkat arcade.

### Multiplayer Poker dan Remi Cangkulan

- Buka game Poker atau Cangkulan, pilih **Main dengan Teman**, lalu pilih **Buat Room**. Bagikan kode room. Teman memilih game yang sama, memasukkan kode, lalu klik **Gabung**.
- Poker: dua pemain manusia, fixed-limit sederhana, tanpa re-raise. Chip virtual gratis, tidak bernilai uang. Host memulai hand berikutnya.
- Cangkulan: dua pemain manusia dan dua bot; host memulai permainan berikutnya. Ikuti bunga kartu, atau cangkul jika tidak memiliki kartu yang cocok.
- **Lawan Bot** tetap tersedia. **Keluar Room** mengakhiri koneksi dan kembali ke mode bot.
- Room menggunakan PeerJS yang sama dengan UNO. Internet diperlukan, dan koneksi dapat gagal pada jaringan dengan NAT/firewall ketat. Tidak perlu API key tambahan. Host mengatur deck, giliran, dan validasi aksi; perangkat tamu hanya menerima kartu sendiri dan informasi meja. Host tetap harus dipercaya karena deck disimpan pada perangkat host. Tidak ada pemulihan sesi setelah putus koneksi.
- Pengujian lokal: 150 simulasi aturan Poker, 150 simulasi Cangkulan, pemeriksaan sintaks JavaScript. Koneksi PeerJS antar perangkat belum diuji secara langsung.

## Integrasi DansTune
Mode default musik sekarang DansTune. Klik Hubungkan DansTune, izinkan koneksi di popup DansTune, lalu masuk atau gunakan mode tamu. Pemutaran tetap berlangsung di DansTune; Arcade mengirim kontrol dan menampilkan metadata melalui postMessage. Instal `arcade-bridge.js` dan tag script yang dijelaskan pada paket patch DansTune terpisah terlebih dahulu. Jika Arcade menggunakan domain non-den-zidan.com, tambahkan origin HTTPS Arcade ke daftar izin pada bridge. Jendela DansTune perlu tetap terbuka; autoplay mungkin memerlukan klik langsung pada player DansTune. Mode YouTube lokal sebelumnya tetap tersedia sebagai alternatif. Tidak ada token akun atau API key DansTune yang dikirim ke Arcade. Integrasi live antar-domain belum diuji.


## Pilihan tampilan
Klik Liquid Glass di area atas game untuk mengaktifkan atau menonaktifkan efek kaca. Pilihan tersimpan di browser. Tema standar adalah default; tidak mengubah sesi musik atau game.

## Remi JQKA
Varian khusus 16 kartu: empat pemain, masing-masing empat kartu; setiap putaran semua mengirim satu kartu ke pemain berikutnya secara serentak. J,Q,K,As sebunga menang; setelah 40 putaran, jumlah kartu sebunga tertinggi menang. Mode bot: satu manusia + tiga bot. Room: dua manusia + dua bot, PeerJS seperti UNO. Host mengirim hanya kartu milik penerima dan status pilihan selama permainan; kartu dibuka setelah selesai. Gratis tanpa taruhan.
