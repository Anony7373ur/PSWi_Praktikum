LAPORAN PRAKTIKUM PENGEMBANGAN SITUS WEB: Debugging, Audit Kualitas, dan Deployment Statis

Nama    : Gabriel Christian Ronaldo Panjaitan
NIM:    : 41426009
Prodi   : DIV Teknologi Rekayasa Perangkat Lunak (41TRPL1)

Laporan:

Penggunaan AI: *Saya tidak pernah memakai AI*

Tujuan: Ini untuk melatih dan belajar koding tentang cara mencari error dan memantau perubahan data memakai debugger dan breakpoint di devtool, memeriksa keamanan dasar serta aksesibilitas halaman web, mengukur baseline kualitas dan performa dengan Lighthouse, serta menyiapkan web statis agar siap di deploy ke hosting.

Asumsi sebelum menguji di modul dan praktikum ini adalah bahwa saya mengira jika fitur tambah, edit, dan hapus sudah berjalan lancar di web maka aplikasi sudah siap di deploy tanpa perlu dicek lagi, tetapi setelah praktikum ini saya belajar bahwa alur perubahan state perlu dipantau lewat breakpoint debugger, tampilan wajib diuji memakai keyboard dan teks mirip tag HTML agar aman serta ramah pengguna, performa web perlu diukur kondisi sebelum dan sesudahnya dengan Lighthouse, dan data localStorage pada hosting memiliki storage origin yang terpisah dari localhost.

--REGRESI DENGAN DEBUGGER--
peserta = peserta.filter(p => p.id !== id);
Tindakan: memeriksa apakah kode ini sudah ada di main.js
Hasil nyata: Ketika tombol hapus atau simpan diklik, eksekusi kode berhenti tepat di baris breakpoint sehingga saya bisa melihat nilai id yang dipilih dan isi array peserta sebelum dan sesudah proses filter atau update dijalankan. Saat diuji dengan input spasi saja, validasi trim() menolak input tersebut sehingga state tidak berubah, sedangkan saat semua data dihapus hingga array kosong, tampilan daftar bersih dan pesan status tampil sesuai kondisi data.
Bukti: tampilan eksekusi yang berhenti pada breakpoint di tab Sources devtool beserta isi variabel id dan array peserta yang terpantau. (Screenshot breakpoint, uji spasi dan uji array kosong)

--KEAMANAN DAN AKSESIBILITAS--
li.textContent = p.nama;
Tindakan: memeriksa apakah kode ini sudah ada di main.js
Hasil nyata: Nama percobaan "<b>Rina</b>" tampil di daftar web sebagai teks literal biasa lengkap dengan tanda kurungnya dan tidak membuat elemen huruf tebal baru di tab Elements karena memakai properti textContent. Saat diuji tanpa mouse menggunakan tombol Tab dan Shift+Tab, urutan fokus berpindah rapi dari kotak input nama, tombol Simpan nama, tombol Reset data latihan, hingga tombol edit dan hapus di setiap baris, dan tombol Enter berfungsi dengan baik tanpa menyimpan data rahasia atau password apa pun di localStorage.
Bukti: tampilan teks literal "<b>Rina</b>" di halaman web dan tab Elements devtool serta indikator fokus keyboard saat navigasi. (Screenshot uji elemen html dan fokus)

--BASELINE KUALITAS--
// Catatan run Lighthouse:
// Browser: Chrome Desktop, Mode: Navigation, Viewport: Mobile, Throttling: Simulated, Waktu: 2026
Tindakan: Menjalankan audit Lighthouse pada halaman web melalui devtool browser dan mencatat kondisi pengujian meliputi jenis browser, mode, viewport, throttling, serta waktu pengukuran sebagai nilai baseline awal, lalu memperbaiki tata letak serta ukuran ruang elemen agar tidak terjadi pergeseran tampilan dan mengukur ulang dengan kondisi yang sama, serta membedakan metrik TBT dengan INP lapangan.
Hasil nyata: Hasil pengukuran baseline awal menunjukkan skor aksesibilitas, praktik terbaik, dan SEO sudah tinggi, namun masih ada catatan pada bagian tata letak dan ukuran teks tombol agar lebih nyaman. Setelah memperbaiki aturan ukuran serta jarak elemen di file style.css dan menjalankan ulang Lighthouse dengan kondisi yang sama persis, skor kualitas meningkat dibanding sebelum perbaikan, dan saya memahami bahwa nilai TBT pada Lighthouse adalah hasil simulasi saat halaman dimuat sedangkan INP adalah pengukuran respons interaksi nyata pengguna di lapangan.
Bukti: laporan skor audit Lighthouse sebelum dan sesudah perbaikan beserta catatan kondisi pengukuran di devtool browser. (Screenshot viewport, throttling, lighthouse, dan uji spasi.)

--KESIAPAN DEPLOYMENT--
// Checklist kesiapan hosting:
// HTTPS, path relatif, penulisan huruf besar kecil file, module, Fetch, dan storage origin terpisah
Tindakan: Memeriksa seluruh checklist kesiapan deployment pada proyek di server lokal mulai dari penggunaan path relatif seperti "./main.js" dan "./style.css", kesesuaian huruf besar dan kecil nama file, memastikan tidak ada data pribadi atau rahasia di dalam kode, melengkapi isi README dan pernyataan penggunaan AI, serta mencatat perbedaan storage origin antara layanan hosting dan localhost.
Hasil nyata: Seluruh file proyek sudah memakai path relatif dan nama file huruf kecil semua sehingga aman dari error 404 saat dipindahkan ke server hosting berbasis Linux yang peka terhadap huruf besar dan kecil, serta tidak ada data pribadi mahasiswa atau kunci rahasia yang ikut tersimpan. Karena belum ada izin publish ke hosting publik, kesiapan situs ditunjukkan lewat server lokal dan dicatat bahwa data localStorage pada domain hosting nantinya memiliki storage origin yang terpisah dari localhost sehingga data latihan di localhost tidak otomatis muncul di web hasil deploy.
Bukti: tampilan web yang berjalan bersih tanpa error di console devtool pada server lokal serta daftar file proyek yang siap diarsipkan. 

== AUDIT KESELURUHAN ==
Kasus:

1. Regresi CRUD -- harapan: Semua fungsi tetap benar -- hasil nyatanya: saat fitur tambah peserta, edit nama, hapus item, muat ulang halaman, dan reset data diuji satu per satu sambil dipantau lewat dev  tool, seluruh fungsi berjalan sesuai harapan dan state di localStorage tetap konsisten


2. Nama markup -- harapan: Teks literal -- hasil nyatanya: saat nama peserta diisi teks berisi tag seperti "<b>Gabriel</b>", halaman web menampilkannya sebagai teks literal biasa dan tidak menjadikannya elemen HTML di DOM karena memakai textContent


3. Keyboard -- harapan: Interaksi lengkap -- hasil nyatanya: saat diuji hanya memakai tombol Tab, Shift+Tab, dan Enter tanpa mouse, seluruh kotak input dan tombol aksi dapat dijangkau dengan indikator fokus yang jelas dan berfungsi penuh


4. Path hosting -- harapan: Tidak 404 bila deploy -- hasil nyatanya: seluruh pemanggilan file CSS dan JavaScript sudah memakai path relatif dengan penulisan huruf kecil yang konsisten sesuai nama file asli sehingga tidak memicu error 404 saat dijalankan di server hosting



Format laporan:

Kasus normal :
Tindakan: Saya menjalankan web pada server lokal, menguji seluruh alur CRUD yaitu menambah peserta, mengedit nama, menghapus satu peserta, memuat ulang halaman, serta menjalankan audit Lighthouse dan navigasi keyboard
Hasil Aktual: Semua operasi CRUD berjalan lancar, perubahan data tersimpan dan pulih dari localStorage dengan benar, navigasi keyboard berfungsi pada semua elemen interaktif, dan skor audit kualitas tampil dengan kondisi pengukuran yang jelas
Bukti dan status: Berhasil 

Kasus batasan
Tindakan: Menguji input form dengan karakter spasi saja, memasukkan nama yang sangat panjang, memasukkan teks mirip tag HTML yaitu "<b>Rina</b>", menghapus semua peserta hingga array kosong, serta menguji tombol reset data latihan
Hasil aktual: Input berisi spasi saja ditolak oleh validasi trim(), nama panjang dan teks "<b>Rina</b>" tampil aman sebagai teks literal tanpa merusak tampilan web, saat array kosong daftar bersih dengan pesan status yang sesuai, dan tombol reset hanya menghapus kunci latihan tanpa mengganggu data lain
Bukti dan status: Berhasil 

Kasus gagal:
Tindakan: Sengaja merusak isi localStorage dengan teks bukan JSON, mencoba menyalin potongan kode lampiran modul yang kurang tanda sama dengan pada deklarasi variabel dan kurang tanda kutip pembuka pada li.append, serta menguji pemanggilan file dengan huruf kapital yang tidak cocok pada path
Hasil aktual: Data storage yang rusak berhasil terdeteksi oleh blok try dan catch sehingga memunculkan pesan peringatan tanpa menimpa data lama, potongan kode modul yang kurang tanda sama dengan dan tanda kutip memicu SyntaxError di console devtool sebelum diperbaiki, dan nama file dengan huruf besar kecil yang salah memicu error 404 di tab Network sebelum disamakan kembali dan diuji ulang
Bukti dan status: Gagal

Milestone: Saya sudah bisa melakukan regresi fitur CRUD menggunakan breakpoint debugger di devtool, memastikan keamanan tampilan teks dan aksesibilitas navigasi keyboard pada web, mengukur kualitas web memakai Lighthouse dengan catatan kondisi yang jelas, serta menyiapkan struktur file statis yang siap untuk deployment
backlog: persiapan proyek minggu 13
buglog: Pada potongan kode lampiran modul halaman 12 sampai 15 terdapat beberapa tanda sama dengan yang hilang saat deklarasi variabel, tanda tambah yang hilang pada perhitungan variabel berikutnya, serta kurang tanda kutip pembuka pada baris li.append sehingga harus diperbaiki agar tidak memicu SyntaxError saat dijalankan di browser.