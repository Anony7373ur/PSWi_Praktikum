LAPORAN PRAKTIKUM PENGEMBANGAN SITUS WEB: CRUD dan Pemulihan State Web Storage

Nama    : Gabriel Christian Ronaldo Panjaitan
NIM:    : 41426009
Prodi   : DIV Teknologi Rekayasa Perangkat Lunak (41TRPL1)

Laporan:

Penggunaan AI: *Saya tidak pernah memakai AI*

Tujuan: Ini untuk melatih dan belajar koding tentang penyimpanan data sementara di peramban menggunakan localStorage agar data peserta tidak hilang saat halaman dimuat ulang, cara membaca dan memeriksa keaslian data JSON dari penyimpanan lokal memakai blok try dan catch, membuat fungsi perubahan nama peserta berdasarkan nomor identitas, serta menangani keadaan data lokal yang rusak tanpa menghapus kunci milik aplikasi lain.

Asumsi sebelum menguji pada praktikum ini adalah bahwa saya mengira data yang sudah disimpan ke localStorage pasti selalu aman dan bisa langsung dipakai saat halaman dimuat ulang tanpa perlu diperiksa lagi, tetapi setelah praktikum ini saya belajar bahwa isi localStorage bisa saja rusak atau diubah manual sehingga harus diperiksa dulu bentuk dan tipe datanya memakai JSON.parse(raw) dan Array.isArray(data) di dalam blok try dan catch, serta fungsi simpan() harus dipanggil setiap kali data ditambah, diubah, atau dihapus.

--MENYIAPKAN STATE--
const KEY = "pswi.peserta.v1";
function simpan() {
  try {
    localStorage.setItem(KEY, JSON.stringify(peserta));
  } catch (error) {
    pesan.textContent = "Gagal menyimpan data ke penyimpanan lokal.";
  }
}
Tindakan: Memindahkan kode ini ke main.js
Hasil nyata: Saat saya menambah peserta baru atau menghapus peserta yang ada, fungsi simpan() langsung menyimpan perubahan ke kunci "pswi.peserta.v1" di bagian Local Storage pada devtool. Data yang tersimpan terlihat berbentuk teks JSON yang rapi sesuai isi daftar terkini dan tidak mengganggu kunci penyimpanan lain yang ada di peramban.
Bukti: tampilan isi kunci "pswi.peserta.v1" pada bagian Application dan Local Storage di dev tool (screenshot Halaman web dan Local storage & application)

--MEMBACA DAN MEMVALIDASI--
try {
  const raw = localStorage.getItem(KEY);
  if (raw !== null) {
    const data = JSON.parse(raw);
    if (!Array.isArray(data) || !data.every(p =>
      Number.isInteger(p.id) && p.id > 0 && typeof p.nama === "string")) {
      throw new Error("Data peserta tidak sesuai");
    }
    peserta = data;
  }
} catch (error) {
  peserta = [];
  pesan.textContent = "Data lokal bermasalah. Periksa atau atur ulang kunci latihan.";
}
Tindakan: Memindahkan kode ini ke main.js 
Hasil nyata: Ketika data di localStorage betul, setelah halaman dimuat ulang seluruh daftar peserta lama langsung dipulihkan dan tampil kembali di layar tanpa hilang. Ketika isi kunci sengaja dibuat tidak sesuai seperti id bernilai negatif atau nama bernilai angka, pemeriksaan melempar kesalahan dan masuk ke blok catch sehingga daftar dikosongkan dan pesan "Data lokal bermasalah. Periksa atau atur ulang kunci latihan." tampil jelas di halaman tanpa tertimpa pesan kosong dari fungsi render().
Bukti: tampilan daftar peserta yang tetap ada setelah halaman dimuat ulang dan tampilan pesan peringatan (screenshot data lokal bermasalah dan nama harus diisi)

--ID DAN UPDATE--
let berikutnya = Math.max(0, ...peserta.map(p => p.id)) + 1;
function ubahNama(id, nama) {
  const bersih = nama.trim();
  if (!bersih) return false;
  peserta = peserta.map(p => p.id === id ? { ...p, nama: bersih } : p);
  simpan();
  render();
  return true;
}
Tindakan: Memindahkan kode ini ke main.js
Hasil nyata: Setelah data lama dipulihkan dan saya memanggil ubahNama(1, "Rina Sari") pada bagian Console, nama peserta bernomor identitas 1 langsung berubah di tampilan maupun di penyimpanan lokal. Ketika saya menambah peserta baru lagi, nomor identitas lanjutannya tetap berurutan dan tidak mengulang angka lama yang sudah terpakai, serta setelah halaman dimuat ulang nama yang sudah diubah tetap tersimpan dengan benar.
Bukti: hasil perubahan nama peserta pada tampilan halaman dan isi localStorage (screenshot local storage dan halaman web)

--RUSAK DAN RESET TERARAH--
localStorage.setItem("pswi.peserta.v1", "bukan-json");
localStorage.removeItem("pswi.peserta.v1");
Tindakan: Memindahkan kode ini ke main.js
Hasil nyata: Saat nilai kunci diisi "bukan-json" lalu halaman dimuat ulang, fungsi JSON.parse(raw) gagal membaca teks tersebut dan masuk ke blok catch sehingga muncul pesan "Data lokal bermasalah. Periksa atau atur ulang kunci latihan." sementara isi data rusak di bagian Application masih tetap ada untuk diperiksa sampai saya menjalankan localStorage.removeItem("pswi.peserta.v1") yang hanya menghapus kunci latihan tanpa menyentuh kunci lain. Batasan yang ditemukan adalah penyimpanan lokal ini bekerja pada satu tab peramban saja, sehingga jika halaman dibuka pada dua tab bersamaan lalu data diubah di tab pertama, tampilan di tab kedua tidak ikut berubah sebelum dimuat ulang.
Bukti: tampilan pesan peringatan dan kondisi bagian Application setelah hanya kunci latihan yang dihapus. Tangkapan layar uji data rusak dan penghapusan kunci terarah. (screenshot uji tidak bisa angka, data lokal bermasalah, dan local storage)

== AUDIT KESELURUHAN ==
Kasus:

1. Tambah lalu muat ulang -- harapan: Data ada -- hasil nyatanya: saat peserta baru ditambahkan lewat formulir lalu halaman dimuat ulang, data peserta tersebut tetap tersimpan di kunci "pswi.peserta.v1" dan tampil kembali di daftar halaman


2. Ubah nama lalu muat ulang -- harapan: Nama berubah -- hasil nyatanya: saat fungsi ubahNama(id, nama) dijalankan untuk mengganti nama peserta lalu halaman dimuat ulang, nama baru tetap tersimpan di localStorage dan tampil menggantikan nama lama

3. Hapus data lalu muat ulang -- harapan: Data hilang -- hasil nyatanya: saat tombol hapus pada salah satu peserta diklik lalu halaman dimuat ulang, peserta tersebut benar-benar hilang dari localStorage maupun daftar tampilan


4. Penyimpanan lokal rusak -- harapan: Pesan kesalahan dan penanganan cadangan jelas -- hasil nyatanya: saat isi kunci "pswi.peserta.v1" diubah menjadi teks "bukan-json" lalu halaman dimuat ulang, blok catch menangkap kegagalan parsing dan menampilkan pesan "Data lokal bermasalah. Periksa atau atur ulang kunci latihan." dengan daftar cadangan kosong yang aman



Format laporan:

Kasus normal :
Tindakan: Saya menambahkan peserta baru melalui formulir, mengubah salah satu nama peserta memakai fungsi ubahNama(id, nama), menghapus satu peserta lain, dan memuat ulang halaman pada setiap langkah sambil memeriksa bagian Application di alat pengembang peramban
Hasil Aktual: Seluruh operasi tambah, baca, ubah, dan hapus tersimpan otomatis ke kunci "pswi.peserta.v1" di localStorage dan tetap bertahan sesuai perubahan terakhir setelah halaman dimuat ulang
Bukti dan status: Berhasil 

Kasus batasan
Tindakan: Menguji pemulihan ketika kunci "pswi.peserta.v1" belum ada sama sekali pada web, menguji penambahan peserta dengan nama yang sangat panjang, menguji perubahan nama dengan input berisi spasi saja lewat ubahNama(1, "   "), serta menguji pembukaan halaman pada dua tab peramban secara bersamaan
Hasil aktual: Ketika kunci belum ada maka daftar dimulai dalam keadaan kosong tanpa pesan kesalahan, nama yang sangat panjang tetap tersimpan dan tampil utuh sebagai teks biasa, input spasi saja ditolak oleh pemeriksaan nama.trim() dan mengembalikan nilai false tanpa merusak data lama, serta perubahan di satu tab tidak otomatis muncul di tab lain sebelum dimuat ulang
Bukti dan status: Berhasil 

Kasus gagal:
Tindakan: Sengaja mengisi kunci "pswi.peserta.v1" dengan teks "bukan-json", mengubah isi larik di penyimpanan lokal menjadi objek tunggal, mengisi id peserta dengan angka negatif, serta mencoba menyalin potongan kode modul yang kurang tanda titik tiga pada Math.max(0, .peserta.map(p => p.id)) dan deklarasi variabel berikutnya dua kali
Hasil aktual: Isi "bukan-json" dan id negatif berhasil terdeteksi oleh blok try dan catch sehingga menampilkan pesan "Data lokal bermasalah. Periksa atau atur ulang kunci latihan.", sedangkan kode pada .peserta.map memicu SyntaxError dan deklarasi 2 kali variabel berikutnya memicu kesalahan penamaan sebelum keduanya diperbaiki dan diuji ulang
Bukti dan status: Gagal

Milestone: Saya sudah bisa menyimpan dan memulihkan data daftar peserta menggunakan localStorage dan tipe data hasil JSON.parse(raw) di dalam blok try dan catch, menjaga urutan nomor peserta setelah pemulihan data, membuat fungsi perubahan nama peserta berdasarkan nomor peserta, serta menangani kerusakan data lokal dengan penghapusan kunci secara terarah.
backlog:tangkapan layar hasil audit aksesibilitas dan performa.
buglog: pada kode localStorage.setItem berada di luar kurawal fungsi simpan() sehingga harus dipindahkan ke dalam badan fungsi, kemudian pemanggilan render() langsung menimpa pesan kesalahan dari blok catch sehingga fungsi render() perlu diatur agar tidak menghapus pesan peringatan saat terjadi kerusakan data, dan sebelum peserta.map serta terdapat deklarasi let berikutnya dua kali yang memicu SyntaxError.