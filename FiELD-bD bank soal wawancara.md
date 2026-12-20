# FiELD-bD: bank soal wawancara

Format data mengikuti kode game di `www/index.html`. Tinggal ganti array lama dengan array di bawah.

- Sawah Quest: ganti `const TANYA=[...]` (wawancara petani ubinan). Tiap main, game mengambil 4 secara acak.
- SoSek Quest: ganti `const KOR=[...]`, lalu tambahkan `KP_TETAP` ke hasil `soalKP()` (lihat catatan di bagian KP). Tiap ruta mengambil 4 soal Kor dan 3 soal KP tanpa pengulangan.
- Tambahkan nama blok baru ke `BLOK_NAMA` (daftar di bagian akhir).

Catatan isi:
- Soal SoSek diambil dari notes "FiELD-bD Susenas: alur dan jebakan" (pedoman Susenas Maret 2027). Nama blok di `BLOK_NAMA` adalah label deskriptif, bukan judul resmi kuesioner.
- Pertanyaan wawancara petani adalah pertanyaan umum seputar usaha tani padi, bukan salinan kuesioner ubinan resmi (materinya belum ada). Cocokkan dulu dengan kuesioner ubinan sebelum dipakai untuk pelatihan.
- `berat: n` artinya pilihan ke-n (mulai dari 0) adalah pelanggaran berat (mengisi pakai dugaan sendiri).

---

## 1. Sawah Quest: wawancara petani ubinan (30 pertanyaan)

Format: `{q:[variasi kalimat petugas], l:'label catatan', opsi:[[jawaban, kalimat tambahan petani ramah]]}`

```js
const TANYA=[
  {q:['Varietas padi apa yang ditanam, Pak/Bu?','Bibit padinya jenis apa, Pak/Bu?'],l:'Varietas',opsi:[['Ciherang','Bibitnya dari kelompok tani.'],['Inpari 32','Baru coba musim ini.'],['Mekongga','Dari musim kemarin juga itu.'],['IR64','Sudah lama pakai itu.'],['Inpari 42','Disarankan penyuluh.']]},
  {q:['Benihnya bersertifikat atau bukan, Pak/Bu?','Benihnya beli berlabel atau hasil sendiri?'],l:'Jenis benih',opsi:[['Bersertifikat','Belinya di kios, ada labelnya.'],['Tidak bersertifikat','Ambil dari panen kemarin.'],['Bantuan pemerintah','Dapat jatah dari dinas.']]},
  {q:['Cara tanamnya bagaimana, Pak/Bu?','Ditanam pakai cara apa padinya?'],l:'Cara tanam',opsi:[['Tanam pindah','Disemai dulu baru dipindah.'],['Tanam benih langsung','Benihnya langsung disebar.']]},
  {q:['Sistem tanamnya pakai apa, Pak/Bu?','Jarak tanamnya model apa?'],l:'Sistem tanam',opsi:[['Jajar legowo','Ada lorong di tiap beberapa baris.'],['Tegel','Jaraknya rata kotak-kotak.'],['Tidak beraturan','Asal tanam saja.']]},
  {q:['Umur bibit waktu ditanam berapa hari?','Bibitnya dipindah umur berapa hari?'],l:'Umur bibit',opsi:[['Kurang dari 15 hari','Masih muda pas dipindah.'],['15 sampai 21 hari','Seperti biasanya.'],['Lebih dari 21 hari','Agak telat pindahnya.']]},
  {q:['Kapan padinya ditanam, Pak/Bu?','Tanamnya bulan apa?'],l:'Bulan tanam',opsi:[['Januari','Pas awal musim hujan.'],['Februari','Agak mundur karena air.'],['Desember','Lebih cepat dari tetangga.']]},
  {q:['Pupuk apa yang dipakai musim ini?','Sawahnya dipupuk pakai apa, Pak/Bu?'],l:'Pupuk',opsi:[['Urea dan NPK','Lengkap dua-duanya.'],['Urea saja','NPK lagi susah dapatnya.'],['Organik / kompos','Bikin sendiri dari kotoran ternak.']]},
  {q:['Berapa kali dipupuk, Pak/Bu?','Pemupukannya berapa kali musim ini?'],l:'Frekuensi pemupukan',opsi:[['Satu kali','Cuma sekali di awal.'],['Dua kali','Awal tanam sama pas bunting.'],['Tiga kali','Biar hasilnya bagus.']]},
  {q:['Pupuknya pupuk subsidi atau beli biasa?','Dapat pupuk subsidi nggak, Pak/Bu?'],l:'Pupuk subsidi',opsi:[['Subsidi','Lewat kelompok tani.'],['Nonsubsidi','Jatah subsidi nggak cukup.'],['Campuran','Sebagian subsidi, sisanya beli.']]},
  {q:['Pakai pestisida nggak, Pak/Bu?','Disemprot obat hama nggak?'],l:'Pestisida',opsi:[['Ya, pestisida kimia','Disemprot dua kali.'],['Ya, pestisida nabati','Bikin sendiri dari daun-daunan.'],['Tidak pakai','Lagi aman, nggak perlu.']]},
  {q:['Ada serangan hama musim ini?','Padinya kena hama nggak, Pak/Bu?'],l:'Hama',opsi:[['Wereng','Lumayan bikin pusing musim ini.'],['Tikus','Banyak yang rusak dimakan.'],['Tidak ada','Alhamdulillah aman.']]},
  {q:['Ada penyakit tanaman yang menyerang?','Daunnya ada yang sakit nggak, Pak/Bu?'],l:'Penyakit',opsi:[['Blas','Daunnya bercak-bercak.'],['Kresek','Daunnya kering dari ujung.'],['Tidak ada','Daunnya sehat semua.']]},
  {q:['Musim ini kena banjir atau kekeringan?','Ada bencana yang kena sawah, Pak/Bu?'],l:'Bencana',opsi:[['Banjir','Sempat terendam beberapa hari.'],['Kekeringan','Air susah pas bulan kemarin.'],['Tidak ada','Cuaca lagi bersahabat.']]},
  {q:['Pengairan sawahnya dari mana?','Airnya dapat dari mana, Pak/Bu?'],l:'Pengairan',opsi:[['Irigasi teknis','Dari saluran bendungan.'],['Tadah hujan','Ya nunggu hujan aja.'],['Irigasi desa','Dari saluran yang dibuat warga.'],['Pompa','Sedot dari sumur bor.']]},
  {q:['Status lahan ini milik sendiri atau bukan?','Sawah ini punya sendiri, Pak/Bu?'],l:'Status lahan',opsi:[['Milik sendiri','Warisan dari orang tua.'],['Sewa','Sewa per musim.'],['Bagi hasil','Hasilnya dibagi sama pemilik.']]},
  {q:['Luas sawah yang ditanami berapa, Pak/Bu?','Sawahnya kira-kira seberapa luas?'],l:'Luas tanam',opsi:[['Kurang dari 0,25 ha','Cuma sepetak kecil.'],['0,25 sampai 0,5 ha','Sekitar seperempat sampai setengah hektar.'],['Lebih dari 0,5 ha','Lumayan luas.']]},
  {q:['Ini musim tanam keberapa tahun ini?','Setahun bisa tanam berapa kali di sini?'],l:'Musim tanam',opsi:[['Musim tanam pertama','Baru pertama tahun ini.'],['Musim tanam kedua','Ini yang kedua.'],['Musim tanam ketiga','Airnya cukup, bisa tiga kali.']]},
  {q:['Sebelum padi, lahan ini ditanami apa?','Musim lalu tanam apa, Pak/Bu?'],l:'Tanaman sebelumnya',opsi:[['Padi','Padi terus dari dulu.'],['Jagung','Gantian sama jagung.'],['Dibiarkan kosong','Istirahat dulu lahannya.']]},
  {q:['Ikut kelompok tani, Pak/Bu?','Bapak/Ibu anggota kelompok tani?'],l:'Kelompok tani',opsi:[['Ya, anggota','Rutin ikut pertemuan.'],['Tidak','Belum sempat daftar.']]},
  {q:['Pernah dapat penyuluhan pertanian?','Ada penyuluh yang datang ke sini?'],l:'Penyuluhan',opsi:[['Pernah','Penyuluhnya datang tiap bulan.'],['Tidak pernah','Belum pernah ada yang datang.']]},
  {q:['Sawahnya ikut asuransi usaha tani?','Ada asuransi buat sawahnya, Pak/Bu?'],l:'Asuransi',opsi:[['Ikut','Didaftarkan lewat kelompok.'],['Tidak ikut','Belum tahu caranya.']]},
  {q:['Modal tanamnya dari mana, Pak/Bu?','Biaya tanamnya pakai uang siapa?'],l:'Sumber modal',opsi:[['Modal sendiri','Pakai tabungan sendiri.'],['Pinjaman bank / KUR','Pinjam lewat KUR.'],['Pinjaman perorangan','Pinjam dulu ke saudara.']]},
  {q:['Mengolah tanahnya pakai apa?','Sawahnya dibajak pakai apa, Pak/Bu?'],l:'Pengolahan tanah',opsi:[['Traktor','Sewa traktor tangan.'],['Kerbau / sapi','Masih pakai kerbau.'],['Cangkul','Dicangkul sendiri.']]},
  {q:['Berapa orang yang kerja di sawah ini?','Yang bantu kerja di sawah berapa orang?'],l:'Tenaga kerja',opsi:[['1 sampai 2 orang','Saya sama istri saja.'],['3 sampai 5 orang','Dibantu keluarga.'],['Lebih dari 5 orang','Pakai buruh tani juga.']]},
  {q:['Penyiangannya pakai apa, Pak/Bu?','Rumputnya dibersihkan pakai apa?'],l:'Penyiangan',opsi:[['Manual','Dicabut pakai tangan.'],['Gasrok','Pakai alat gasrok.'],['Herbisida','Disemprot obat rumput.']]},
  {q:['Biasanya panen pakai alat apa?','Nanti panennya pakai apa, Pak/Bu?'],l:'Alat panen',opsi:[['Sabit','Pakai tenaga orang, borongan.'],['Mesin panen (combine)','Sewa mesinnya per petak.'],['Ani-ani','Masih cara lama di sini.']]},
  {q:['Perontokan gabahnya pakai apa?','Gabahnya dirontokkan pakai apa?'],l:'Perontokan',opsi:[['Digebot','Dipukul ke papan.'],['Mesin perontok','Sewa thresher.'],['Diinjak','Cara lama, diinjak-injak.']]},
  {q:['Hasil panennya biasanya dijual atau disimpan?','Gabahnya mau dijual, Pak/Bu?'],l:'Pemanfaatan hasil',opsi:[['Dijual semua','Langsung ke tengkulak.'],['Sebagian dijual','Sebagian buat makan.'],['Dikonsumsi sendiri','Buat stok di rumah.']]},
  {q:['Biasanya dijual dalam bentuk apa?','Jualnya gabah basah atau kering?'],l:'Bentuk jual',opsi:[['Gabah kering panen','Langsung habis panen.'],['Gabah kering giling','Dijemur dulu baru dijual.'],['Beras','Digiling dulu baru dijual.']]},
  {q:['Musim ini dapat bantuan apa dari pemerintah?','Ada bantuan pertanian yang diterima?'],l:'Bantuan',opsi:[['Benih','Dapat benih dari dinas.'],['Pupuk','Dapat pupuk tambahan.'],['Alat mesin pertanian','Kelompok dapat traktor.'],['Tidak ada','Belum dapat apa-apa.']]}
];
```

---

## 2. SoSek Quest: bank soal Kor (58 soal)

Format: `{b:'kode blok', c:'cerita responden', q:'pertanyaan', o:[pilihan], a:indeks benar, k:'penjelasan', berat:indeks pelanggaran (opsional)}`

```js
const KOR=[
 // --- soal lama (22) ---
 {b:'IV',c:'Anak saya yang kedua kuliah di Bandung, ngekos di sana, pulang sebulan sekali.',q:'Apakah anak kedua dicatat sebagai ART?',o:['Ya, ART','Bukan ART'],a:1,k:'Anak yang kuliah dan tinggal di kota lain sudah jadi ruta sendiri di tempat tinggalnya, jadi bukan ART.'},
 {b:'IV',c:'Ada adik ipar saya yang numpang di sini sejak dua tahun lalu.',q:'Adik ipar tersebut?',o:['Termasuk ART','Bukan ART, cuma tamu'],a:0,k:'Tamu yang sudah tinggal 1 tahun lebih, atau berniat menetap, termasuk ART.'},
 {b:'IV',c:'Suami saya pelaut, pulang tiap 4 bulan sekali.',q:'Suami responden?',o:['Tetap ART','Bukan ART'],a:0,k:'Pelaut, pilot, atau pekerja tambang yang pulang berkala kurang dari 1 tahun tetap ART.'},
 {b:'IV',c:'Ada pembantu yang datang pagi, pulang sore ke rumahnya sendiri.',q:'Pembantu tersebut?',o:['ART','Bukan ART'],a:1,k:'Pembantu yang tidak menginap bukan ART.'},
 {b:'IV',c:'Umur saya... ya 50 tahunan lah.',q:'Apa yang dilakukan?',o:['Tulis 50 tahun','Probing pakai dokumen atau kejadian penting','Isi perkiraan sendiri'],a:1,berat:2,k:'Umur yang dijawab bulat harus diprobing pakai dokumen atau kejadian penting. Mengisi perkiraan sendiri termasuk pelanggaran.'},
 {b:'IV',c:'Anak ini anak angkat kami, tapi cuma lisan, nggak ada surat apa-apa.',q:'Hubungan dengan KRT?',o:['Anak angkat','Tidak dicatat sebagai anak angkat'],a:1,k:'Anak angkat yang hanya lisan, tanpa catatan sipil, pengadilan agama, atau adat, tidak dicatat sebagai anak angkat.'},
 {b:'V',c:'Saya punya NIK, tapi lupa angkanya, KTP juga lagi hilang.',q:'Apa yang dilakukan untuk isian NIK?',o:['Kosongkan saja','Isi kode khusus NIK tidak diketahui dan beri catatan','Karang angkanya'],a:1,berat:2,k:'NIK yang tidak ingat atau tidak ada catatan: 4 digit terakhir P.505 diisi 9998, lalu kode 9 di P.506, P.507, P.509, plus catatan.'},
 {b:'V',c:'NIK di KTP sama di KK saya kok beda ya?',q:'Pakai yang mana?',o:['Yang di KTP','Yang di KK','Dokumen yang paling baru'],a:2,k:'Kalau NIK di KTP dan KK beda, pakai dokumen yang paling baru.'},
 {b:'VII',c:'Minggu lalu saya bantu-bantu di warung, totalnya kira-kira 1 jam.',q:'Status bekerja?',o:['Bekerja','Tidak bekerja'],a:0,k:'Bekerja minimal 1 jam seminggu, boleh kumulatif, sudah dihitung bekerja.'},
 {b:'VII',c:'Saya karyawan pabrik, tapi minggu lalu sakit, nggak masuk kerja.',q:'Status pekerjaan?',o:['Tidak bekerja','Punya pekerjaan tapi sementara tidak bekerja'],a:1,k:'Karyawan yang sakit seminggu terakhir punya pekerjaan tapi sementara tidak bekerja.'},
 {b:'VII',c:'Saya punya rekening, tapi atas nama kelompok tani.',q:'Kepemilikan rekening?',o:['Punya rekening','Dianggap tidak punya rekening'],a:1,k:'Rekening atas nama kelompok, atau rekening terblokir, dianggap tidak punya rekening.'},
 {b:'VII',c:'Saya bukain rekening tabungan atas nama anak saya.',q:'Siapa yang dianggap punya rekening?',o:['Orang tua saja','Anak saja','Orang tua dan anak'],a:2,k:'Orang tua yang membuka rekening atas nama anak: dua-duanya dianggap punya rekening.'},
 {b:'VIII',c:'HP saya nggak ada SIM card-nya, cuma pakai wifi.',q:'Menggunakan telepon seluler?',o:['Ya','Tidak'],a:1,k:'HP tanpa SIM card, tablet, atau smartwatch tidak termasuk menggunakan telepon seluler.'},
 {b:'VIII',c:'Saya punya kartu SIM aktif, tapi HP-nya rusak, sekarang nggak punya HP.',q:'Memiliki HP?',o:['Ya','Tidak'],a:1,k:'Punya kartu aktif tapi tidak punya HP tidak termasuk memiliki HP.'},
 {b:'IX',c:'Kemarin ada SMS penipuan minta transfer, saya cuekin aja.',q:'Korban kejahatan?',o:['Ya, penipuan','Bukan korban'],a:1,k:'SMS/WA penipuan yang diabaikan bukan korban. Kalau sudah transfer uang, baru termasuk korban.'},
 {b:'XI',c:'Bulan lalu saya batuk, beli obat langsung ke apoteker.',q:'Termasuk rawat jalan?',o:['Ya','Tidak'],a:1,k:'Dapat obat dari apoteker bukan rawat jalan.'},
 {b:'XI',c:'Istri saya bulan lalu melahirkan normal di bidan.',q:'Melahirkan normal termasuk keluhan kesehatan?',o:['Ya','Tidak'],a:1,k:'Melahirkan normal bukan keluhan kesehatan. Caesar karena alasan medis termasuk keluhan lainnya.'},
 {b:'XV',c:'Kemarin saya nggak makan siang karena lagi puasa.',q:'Termasuk "lapar tapi tidak makan"?',o:['Ya','Tidak'],a:1,k:'Puasa atau diet bukan "lapar tapi tidak makan".'},
 {b:'XVI',c:'Lantai rumah ini separuh keramik, separuh semen, luasnya sama.',q:'Jenis lantai terluas yang dicatat?',o:['Keramik (kualitasnya lebih baik)','Terserah responden','Semen'],a:0,k:'Dua jenis lantai dengan luas sama: pilih yang nilainya lebih tinggi (kode terkecil).'},
 {b:'XVI',c:'Sampah kami diambil pemulung tiap pagi.',q:'Termasuk layanan pengumpulan sampah?',o:['Ya','Tidak'],a:1,k:'Pemulung yang mengambil sampah bukan layanan pengumpulan sampah.'},
 {b:'XVII',c:'Saya punya kartu Flazz buat bayar tol.',q:'Termasuk e-wallet?',o:['Ya','Bukan e-wallet'],a:1,k:'E-money (Brizzi, Flazz) bukan e-wallet.'},
 {b:'IV',c:'Ibu saya tinggal di rumah sebelah. Tiap hari saya kirim masakan jadi buat beliau.',q:'Ibu responden?',o:['Ikut ruta anaknya','Ruta terpisah'],a:0,k:'Ibu yang dikirim masakan jadi oleh anak ikut ruta anaknya. Kalau yang dikirim bahan mentah lalu dimasak sendiri, ibu ruta terpisah.'},

 // --- soal baru (36) ---
 {b:'UMUM',c:'Responden: "Udah, pertanyaan yang itu dilewati aja, pasti jawabannya sama kayak tadi."',q:'Apa yang dilakukan?',o:['Lewati dan isi sama seperti sebelumnya','Tetap tanyakan semua pertanyaan'],a:1,berat:0,k:'Semua pertanyaan wajib ditanyakan, kecuali yang perintahnya pengamatan. Mengisi pakai dugaan sendiri termasuk pelanggaran.'},
 {b:'UMUM',c:'Di kuesioner ada kalimat huruf kapital dan ada keterangan huruf kecil.',q:'Bagian mana yang dibacakan ke responden?',o:['Yang huruf kapital','Yang huruf kecil','Dua-duanya'],a:0,k:'Teks berhuruf KAPITAL dibacakan, huruf kecil tidak.'},
 {b:'UMUM',c:'Pertanyaan pilihan dengan kode huruf A, B, C. Responden memilih dua jawaban.',q:'Bolehkah dilingkari lebih dari satu?',o:['Boleh, kode huruf boleh lebih dari satu','Tidak boleh, pilih satu saja'],a:0,k:'Kode huruf (A, B, C) boleh dilingkari lebih dari satu. Kode angka hanya boleh satu.'},
 {b:'IV',c:'Nama anak saya Muhammad Rizki, tapi biasa dipanggil Iki. Bapaknya Haji Abdullah.',q:'Cara menulis nama ART?',o:['Iki dan H. Abdullah','Muhammad Rizki dan Abdullah','M. Rizki dan Haji Abdullah'],a:1,k:'Nama ART ditulis lengkap, tanpa singkatan, sebutan, atau gelar.'},
 {b:'IV',c:'Kakek ini mengangkat cucunya sebagai anak dan sudah dibuatkan akte.',q:'Hubungan cucu dengan kakek dicatat sebagai?',o:['Anak angkat','Cucu'],a:1,k:'Kakek yang mengangkat cucu dan membuat akte, hubungannya tetap kakek dan cucu.'},
 {b:'IV',c:'Ada mahasiswa kos di sini, tapi makannya beli sendiri di luar.',q:'Anak kos tersebut?',o:['ART','Bukan ART'],a:1,k:'Anak kos tanpa makan bukan ART.'},
 {b:'IV',c:'Menantu saya baru datang dari Jawa minggu lalu dan berniat menetap di sini.',q:'Menantu tersebut?',o:['ART','Belum ART karena belum 6 bulan'],a:0,k:'Orang yang baru datang tapi berniat menetap termasuk ART.'},
 {b:'I–III',c:'Di DSRT tertulis KRT Pak Darto, tapi beliau sudah meninggal. Sekarang yang jadi KRT istrinya.',q:'Nama KRT diisi bagaimana?',o:['Ubah nama di DSRT jadi nama istri','Nama di DSRT tetap, nama KRT di daftar ART sesuai kondisi lapangan dan diberi catatan'],a:1,k:'P.110 tetap sesuai DSRT, P.402 baris 1 sesuai kondisi lapangan, dan alasannya dicatat di Blok XXI.'},
 {b:'I–III',c:'Ruta sampel menolak diwawancarai sampai akhir masa pendataan.',q:'Apa yang dilakukan?',o:['Ganti dengan tetangga sebelahnya','Catat sebagai menolak dan buat berita acara nonrespon'],a:1,berat:0,k:'Mengganti ruta yang menolak dengan tetangganya dilarang. Statusnya tetap nonrespon dengan berita acara.'},
 {b:'I–III',c:'Ruta sampel ternyata sudah pindah ke luar SLS, tapi rumah barunya cuma beda satu gang.',q:'Didata atau tidak?',o:['Didata, kan dekat','Tidak didata'],a:1,k:'Ruta sampel yang pindah keluar SLS saat pendataan tidak didata, meskipun pindahnya dekat.'},
 {b:'I–III',c:'KRT sedang sakit, yang merawatnya perawat yang bukan ART.',q:'Siapa pemberi informasinya?',o:['Perawatnya','KRT atau pasangannya'],a:1,k:'Pemberi informasi tetap KRT atau pasangannya. Perawat hanya membantu mengambilkan dokumen atau menyampaikan jawaban.'},
 {b:'VI',c:'Saya dulu sekolah di Bogor. Anak saya lahir di Cina.',q:'Apa yang dilakukan?',o:['Langsung catat jawabannya','Tanyakan spesifik: Kota/Kab Bogor, dan Tiongkok/Hongkong/Makao/Taiwan'],a:1,k:'Kab dan Kota bernama sama (Bogor, Solok, Tegal), atau jawaban "Cina", harus ditanyakan spesifik.'},
 {b:'VI',c:'Anak saya mondok di pesantren yang cuma belajar kitab kuning.',q:'Pesantren tersebut termasuk?',o:['Pendidikan formal','Pendidikan nonformal','Bukan pendidikan formal maupun nonformal'],a:2,k:'Pesantren yang hanya mengajarkan kitab kuning bukan pendidikan formal maupun nonformal.'},
 {b:'VI',c:'Anak saya dapat makan bergizi gratis dari sekolah pas tahun lalu, sekarang sudah nggak.',q:'Termasuk pernah menerima MBG?',o:['Ya','Tidak, karena bukan setahun terakhir'],a:0,k:'Periode MBG adalah sejak Januari 2025, sedang atau pernah menerima. Bukan setahun terakhir.'},
 {b:'VII',c:'Saya tukang bangunan. Minggu lalu nggak ada proyek, jadi saya perbaiki atap rumah sendiri.',q:'Status pekerjaan?',o:['Bekerja','Punya pekerjaan tapi sementara tidak bekerja'],a:1,k:'Tukang yang memperbaiki rumah sendiri saat sedang tidak kerja termasuk sementara tidak bekerja.'},
 {b:'VII',c:'Saya punya BPJS Kesehatan PBI dari pemerintah.',q:'Termasuk layanan jasa keuangan?',o:['Ya','Bukan'],a:1,k:'BPJS PBI atau BPJS mandatori bukan layanan jasa keuangan.'},
 {b:'VIII',c:'HP saya ada SIM card-nya, tapi cuma dipakai nonton YouTube.',q:'Memiliki/menguasai HP?',o:['Ya','Tidak, karena tidak untuk telepon'],a:0,k:'Punya HP ber-SIM walau cuma buat YouTube tetap dihitung memiliki/menguasai HP.'},
 {b:'IX',c:'Kemarin touring ke kabupaten sebelah, di sana cuma 3 jam terus pulang.',q:'Termasuk melakukan perjalanan?',o:['Ya','Bukan'],a:1,k:'Ke luar kab/kota kurang dari 6 jam bukan perjalanan, kecuali kumulatifnya 6 jam di kab/kota yang sama.'},
 {b:'IX',c:'Saya ditelepon penipu, terus sempat transfer 500 ribu.',q:'Status korban?',o:['Bukan korban','Korban kejahatan lainnya'],a:1,k:'Penipuan yang sampai transfer uang termasuk korban kejahatan lainnya.'},
 {b:'IX',c:'Rumah saya kemalingan, malingnya juga sempat mukul saya.',q:'Dicatat sebagai apa?',o:['Semua jenis kejahatan','Jenis yang terberat menurut hierarki','Yang pertama terjadi'],a:1,k:'Kejahatan berantai dicatat jenis terberat menurut hierarki.'},
 {b:'X',c:'Mata saya minus, tapi kalau pakai kacamata normal.',q:'Kesulitan melihat dinilai bagaimana?',o:['Kondisi saat memakai alat bantu','Kondisi tanpa kacamata'],a:0,k:'Kesulitan fungsional dinilai saat memakai alat bantu. Gangguan mengingat dan emosi ditanyakan hati-hati.'},
 {b:'XI',c:'Bapak saya dulu bisa baca, sekarang nggak bisa karena katarak.',q:'Status baca tulis?',o:['Bisa baca tulis','Tidak bisa baca tulis'],a:0,k:'Buta huruf karena katarak atau stroke padahal dulu bisa, tetap dikategorikan bisa baca tulis.'},
 {b:'XI',c:'Saya tebus resep dokter lewat aplikasi Halodoc.',q:'Termasuk rawat jalan?',o:['Ya, lainnya','Tidak'],a:0,k:'Tebus resep lewat Halodoc termasuk rawat jalan (lainnya). Beli obat langsung ke apoteker bukan rawat jalan.'},
 {b:'XII',c:'Ibu saya sekarang lagi dirawat di rumah sakit, belum pulang.',q:'Dihitung pernah rawat inap?',o:['Ya','Belum dihitung'],a:1,k:'Yang sedang dirawat inap saat pendataan belum dihitung pernah rawat inap.'},
 {b:'XIII',c:'Bayi saya ASI terus, cuma sekali dikasih madu sedikit.',q:'ASI eksklusif?',o:['Ya, ASI eksklusif','Bukan ASI eksklusif'],a:1,k:'Bayi yang diberi madu atau sari kurma walau sedikit bukan ASI eksklusif.'},
 {b:'XIII',c:'Anak saya makan bubur campur bayam, ayam, dan telur.',q:'Cara mencatat kelompok makanannya?',o:['Pilih satu kelompok utama','Lingkari di masing-masing kelompok makanan'],a:1,k:'Makanan campuran dilingkari di masing-masing kelompok makanannya.'},
 {b:'XIII',c:'Anak saya umur 2 tahun minum susu UHT. Adiknya minum susu formula.',q:'Mana yang masuk butir susu hewan?',o:['Susu UHT anak 2 tahun','Susu formula','Dua-duanya'],a:0,k:'Susu formula masuk butir A. Susu segar/UHT untuk anak di atas 1 tahun masuk butir B. Susu rasa dan susu kedelai bukan butir B.'},
 {b:'XIII',c:'Mainan anak saya cuma game puzzle di HP. Bukunya buku pelajaran sekolah.',q:'Termasuk punya mainan dan buku anak?',o:['Ya, dua-duanya','Bukan dua-duanya'],a:1,k:'Game puzzle di HP bukan mainan, dan buku pelajaran bukan buku anak.'},
 {b:'XVI',c:'Kami punya jamban sendiri, tapi biasanya BAB di MCK umum.',q:'Fasilitas BAB yang dicatat?',o:['Tidak ada fasilitas','Sesuai fasilitas yang punya/dipakai, bukan "tidak ada"'],a:1,k:'Punya jamban tapi BAB di MCK atau milik ruta lain bukan kategori tidak ada fasilitas.'},
 {b:'XVI',c:'Rumah ini rumah warisan orang tua, belum dibagi ke saudara.',q:'Status kepemilikan?',o:['Langsung pilih lainnya','Pastikan dulu status kepemilikannya'],a:1,k:'Rumah warisan atau rumah gadai bukan otomatis "lainnya". Pastikan status kepemilikannya.'},
 {b:'XVI',c:'Ditanya soal rasa aman jalan kaki malam hari, responden menceritakan kejadian bulan lalu.',q:'Periode rujukannya?',o:['Sebulan terakhir','1 Januari sampai 31 Desember 2026'],a:1,k:'Rasa aman jalan kaki (malam dan siang) periodenya 1 Januari–31 Desember 2026.'},
 {b:'XVII',c:'Saya punya akun e-wallet, tapi saldonya nol.',q:'Dihitung punya e-wallet?',o:['Ya','Tidak, karena saldonya nol'],a:0,k:'Akun e-wallet bersaldo nol tetap dihitung punya.'},
 {b:'XVIII',c:'Kami punya sepeda listrik, tapi nggak ada suratnya.',q:'Termasuk sepeda motor?',o:['Ya','Bukan'],a:1,k:'Sepeda listrik tanpa surat bukan sepeda motor.'},
 {b:'XVIII',c:'Di dapur ada teko listrik buat masak air.',q:'Termasuk water heater?',o:['Ya','Bukan'],a:1,k:'Teko listrik bukan water heater.'},
 {b:'XVIII',c:'Perahu ini bantuan pemerintah untuk kelompok nelayan, kami ikut memakainya.',q:'Termasuk aset milik ruta?',o:['Ya','Bukan milik'],a:1,k:'Kapal bantuan pemerintah untuk kelompok bukan milik ruta.'},
 {b:'XX',c:'Di ruta ini ada dua keluarga, dua-duanya dapat bantuan sembako.',q:'Apa yang dilakukan?',o:['Catat satu saja','Catat dan beri penjelasan'],a:1,k:'Satu ruta dengan beberapa keluarga yang masing-masing dapat bantuan dicatat dan diberi penjelasan.'}
];
```

Jumlah Kor: 22 lama + 36 baru = 58 soal.

---

## 3. SoSek Quest: bank soal KP

`soalKP()` yang sekarang (9 soal dengan angka acak) tetap dipakai. Tambahkan 16 soal tetap ini, misalnya di akhir `soalKP()`: `return [...soalLama, ...KP_TETAP];`

```js
const KP_TETAP=[
 {b:'KP IV.1',c:'Kami makan sayur pakis hutan, di daftar komoditas nggak ada.',q:'Dicatat di mana?',o:['Paksakan ke sayur yang mirip','Probing, lalu catat di rincian sayur lainnya'],a:1,k:'Sayur lokal yang tidak ada di daftar jangan dipaksakan ke rincian yang mirip. Probing, lihat yang dijual di pasar sekitar, lalu catat di rincian "lainnya".'},
 {b:'KP IV.1',c:'Seminggu ini kami makan ikan layang 1 kg.',q:'Nama komoditas ditulis?',o:['Ikan layang','Layang'],a:1,k:'Rincian ikan sekarang cuma ditulis nama ikannya (Layang, Belanak), tanpa kata "ikan".'},
 {b:'KP IV.1',c:'Responden: "Langsung aja tulis yang biasa kami makan, nggak usah dibacain satu-satu."',q:'Apa yang dilakukan?',o:['Tulis sesuai ingatan responden','Bacakan komoditas satu per satu, cek yang dikonsumsi'],a:1,k:'Komoditas dibacakan satu per satu, beri tanda cek di yang dikonsumsi, lalu tanyakan lagi yang belum dicek.'},
 {b:'KP IV.1',c:'Minggu lalu kami beli beras 10 kg, tapi yang kepakai baru 5 kg.',q:'Konsumsi beras seminggu?',o:['10 kg (yang dibeli)','5 kg (yang benar-benar dikonsumsi)'],a:1,k:'Konsumsi makanan pakai consumption approach: yang dicatat yang benar-benar dikonsumsi seminggu terakhir.'},
 {b:'KP IV.2',c:'Bulan lalu kami beli kulkas baru, kirimnya baru minggu ini.',q:'Kapan dicatat?',o:['Saat dibayar','Saat barang diterima'],a:1,k:'Bukan makanan pakai delivery approach: dicatat saat barang diterima dan dinilai dengan harga pasar.'},
 {b:'KP IV.2',c:'Rumah ini milik sendiri, nggak bayar sewa.',q:'Pengeluaran perumahan diisi?',o:['Nol, karena tidak bayar sewa','Perkiraan sewa rumah'],a:1,k:'Rumah milik sendiri atau bebas sewa diisi perkiraan sewa rumah.'},
 {b:'KP IV.2',c:'Atap rumah bocor, kami ganti genteng beberapa buah.',q:'Pengeluaran ini masuk?',o:['Konsumsi bukan makanan (pemeliharaan ringan)','Perubahan aset (menambah bangunan)'],a:0,k:'Pemeliharaan dan perbaikan ringan masuk konsumsi bukan makanan. Yang memperluas atau menambah bangunan masuk Blok V.'},
 {b:'KP IV.2',c:'Kami pakai panel surya 200 watt, nyala 5 jam sehari.',q:'Cara menghitung pemakaian listriknya?',o:['Watt × jam pemakaian sebulan ÷ 1000','Watt saja'],a:0,k:'Listrik tenaga surya dihitung dari watt × jam pemakaian sebulan ÷ 1000 (kWh).'},
 {b:'KP IV.1',c:'Ibu saya tinggal sendiri, tapi tiap hari kami kirim bahan mentah, ibu masak sendiri.',q:'Ibu responden?',o:['Ikut ruta anaknya','Ruta terpisah'],a:1,k:'Kalau yang dikirim bahan mentah lalu dimasak sendiri, ibu ruta terpisah.'},
 {b:'KP V',c:'Usaha warung saya: ada biaya sewa tempat dan bunga pinjaman modal.',q:'Masuk biaya produksi usaha?',o:['Ya, dua-duanya','Tidak, masuk pendapatan kepemilikan'],a:1,k:'Sewa lahan dan bunga modal tidak termasuk biaya produksi usaha, karena masuk V.D. Konsumsi ruta juga harus dipisahkan dari biaya usaha.'},
 {b:'KP V',c:'Saya pensiunan, sekarang masih menempati rumah dinas.',q:'Rumah dinas ini?',o:['Tidak dicatat','Dicatat sebagai pensiun dalam bentuk barang/jasa'],a:1,k:'Pensiun dalam bentuk barang/jasa sekarang dibuka, misalnya rumah dinas yang ditempati.'},
 {b:'KP V',c:'Saya bangun dapur, dikerjakan sendiri bareng anak, cuma beli material.',q:'Nilai produksinya?',o:['Material saja','Material + jasa (diimputasi walau tidak dibayar)'],a:1,k:'Nilai produksi bangunan sama-sama material + jasa, diimputasi kalau tidak dibayar. Biaya produksi dan pengambilan tabungan hanya untuk uang yang benar-benar keluar.'},
 {b:'KP VII',c:'Saya dapat dividen saham, terus juga jual sebagian saham buat ambil modal.',q:'Dividennya masuk?',o:['Pendapatan kepemilikan','Transaksi keuangan'],a:0,k:'Margin/dividen saham masuk pendapatan kepemilikan (V.D). Pengembalian modal masuk transaksi keuangan.'},
 {b:'KP V',c:'Suami saya kerja di kota lain, ngontrak rumah di sana.',q:'Sewa kontrakan itu masuk imputasi sewa rumah milik sendiri?',o:['Ya','Tidak'],a:1,k:'Sewa kontrakan KRT di kota tempat kerja tidak masuk V.C R1. Yang masuk hanya imputasi sewa rumah milik sendiri.'},
 {b:'KP VI–VII',c:'Ruta ini beli motor kredit, jadi pengeluaran setahun jauh lebih besar dari pendapatan.',q:'Selisih Blok VI minus besar, bagaimana?',o:['Pasti salah, ubah angkanya','Wajar, karena ada pinjaman, cukup diberi penjelasan'],a:1,berat:0,k:'Beli motor kredit membuat Blok VI bisa minus besar dan itu wajar, karena tertutup pinjaman di Blok VII. Mengubah angka sendiri termasuk pelanggaran.'},
 {b:'KP IV.1',c:'Ada halaman komoditas yang terisi 7 rincian, termasuk 2 subkelompok.',q:'Jumlah komoditas terisi di pojok kanan atas?',o:['7','5'],a:1,k:'Jumlah komoditas terisi di pojok kanan atas tiap halaman dihitung tanpa subkelompok.'}
];
```

Total SoSek: 58 Kor + 9 KP acak + 16 KP tetap = **83 soal**.

---

## 4. Tambahan `BLOK_NAMA`

```js
const BLOK_NAMA={
 'UMUM':'Aturan wawancara','I–III':'Keterangan tempat & hasil pendataan','IV':'Keterangan anggota rumah tangga','V':'Identitas kependudukan',
 'VI':'Pendidikan','VII':'Ketenagakerjaan & keuangan','VIII':'Penggunaan HP','IX':'Perjalanan & kriminalitas','X':'Kesulitan fungsional',
 'XI':'Kesehatan','XII':'Rawat inap','XIII':'Balita','XV':'Ketahanan pangan','XVI':'Perumahan','XVII':'Keuangan digital','XVIII':'Aset rumah tangga','XX':'Bantuan sosial',
 'KP IV.1':'Konsumsi makanan seminggu','KP IV.2':'Konsumsi bukan makanan','KP V':'Pendapatan','KP VII':'Transaksi keuangan','KP V.G':'Perubahan aset','KP VI–VII':'Rekap pendapatan & transaksi'
};
```

---

Fungsional Perkabelan BPS Kabupaten Lampung Barat
