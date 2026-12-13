export const FAQ_ITEMS = [
  {
    question: 'Apa fungsi ekstensi Chrome Sensor Kata Otomatis?',
    answer:
      'Sensor Kata Otomatis adalah ekstensi Chrome Manifest V3 gratis untuk menyembunyikan, menyensor, dan memformat kata kasar, spoiler, judi online, maupun istilah sensitif lainnya di halaman web secara otomatis dan real-time menggunakan TreeWalker dan MutationObserver.'
  },
  {
    question: 'Bagaimana cara memasang Sensor Kata Otomatis di Chrome atau Microsoft Edge?',
    answer:
      'Unduh file ZIP rilis terbaru dari GitHub Releases (misalnya sensor-kata-otomatis-v1.5.0.zip), ekstrak ke folder permanen, buka chrome://extensions/ atau edge://extensions/, aktifkan Developer mode, lalu klik Load unpacked dan pilih folder hasil ekstrak yang berisi manifest.json.'
  },
  {
    question: 'Apa perbedaan Sensor Default (teks-sensor) dan Sensor Custom?',
    answer:
      'Sensor Default (teks-sensor) berisi daftar kata bawaan Bahasa Indonesia (1.075 entri), English (413 entri), dan Narkotika & Obat Terlarang (105 istilah) yang dapat diperbarui dari GitHub melalui tombol Cek Update List File Sensor. Sementara Sensor Custom memungkinkan Anda membuat daftar kata terstruktur per judul/kategori dengan Add Via URL, Add Via File, Edit, Hapus, dan toggle ON/OFF.'
  },
  {
    question: 'Apakah ekstensi Sensor Kata Otomatis aman dan menjaga privasi pengguna?',
    answer:
      'Ya. Seluruh pemrosesan pemindaian dan penyensoran teks berjalan 100% lokal di browser Anda tanpa mengirim riwayat browsing atau isi halaman web ke server eksternal. Daftar kata dan gaya tampilan disimpan secara lokal melalui chrome.storage.'
  },
  {
    question: 'Bagaimana cara mengimpor daftar kata dari file .txt atau URL raw?',
    answer:
      'Anda dapat mengklik tombol Impor (.txt) di popup utama untuk memilih atau drag & drop file .txt (mode Gabungkan atau Ganti semua) serta memasukkan URL raw .txt, atau menggunakan tombol Add Via URL dan Add Via File saat membuat kategori di tab Sensor Custom.'
  },
  {
    question: 'Bisakah gaya tampilan teks yang disensor dan teks aslinya dikustomisasi?',
    answer:
      'Ya. Melalui dropdown Tampilan Sensor Kata tersedia 3 pola sensor (x*****x, *******, x***x***x), jendela Style Teks mengatur Bold, Italic, ukuran px, warna teks, warna background, transparansi (0%-100%), serta padding, dan Tampilkan Teks Asli mengatur apakah kata asli boleh dilihat saat hover atau diklik.'
  },
  {
    question: 'Bagaimana cara memperbarui daftar kata bawaan tanpa memasang ulang ekstensi?',
    answer:
      'Buka Setting pada bagian Sensor Teks Advance, masuk ke tab Sensor Default (teks-sensor), lalu klik tombol Cek Update List File Sensor. Ekstensi akan mengambil pembaruan terbaru langsung dari commit SHA terbaru GitHub tanpa terhalang cache CDN.'
  }
];
