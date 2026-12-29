export const majors = ['Perkantoran', 'RPL', 'TKJ', 'DKV', 'Pemasaran/Marketing']
export const sections = [
  { id: 'Dasar', duration: 15, weight: 0.3 },
  { id: 'Teknis', duration: 25, weight: 0.4 },
  { id: 'Profesional', duration: 15, weight: 0.3 },
]

const basicPrompts = [
  ['Saat menerima tugas dengan tenggat dekat dan instruksi belum lengkap, apa langkah awal terbaik?', ['Mulai mengerjakan berdasarkan tebakan', 'Konfirmasi hasil yang diharapkan dan tenggat', 'Menunggu sampai ada yang mengingatkan', 'Mengerjakan tugas lain yang lebih mudah'], 1, 'Komunikasi'],
  ['Kamu menerima beberapa tugas sekaligus. Bagaimana menentukan urutannya?', ['Pilih yang paling disukai', 'Dahulukan yang paling cepat selesai saja', 'Bandingkan tenggat, dampak, dan ketergantungan tugas', 'Kerjakan semuanya sedikit demi sedikit'], 2, 'Prioritas'],
  ['Sebelum mengirim dokumen kerja, hal paling penting yang perlu dilakukan adalah…', ['Memeriksa isi, nama berkas, dan penerima', 'Mengubah semua teks menjadi huruf kapital', 'Menghapus riwayat revisi tanpa memeriksa isi', 'Mengirim salinan ke semua kontak'], 0, 'Ketelitian'],
  ['Jika menemukan informasi yang tidak kamu pahami, kamu sebaiknya…', ['Mengabaikannya', 'Mengubahnya agar terlihat lengkap', 'Mencari sumber tepercaya atau bertanya kepada penanggung jawab', 'Menyebarkan pertanyaan ke grup umum'], 2, 'Pemecahan masalah'],
  ['Dalam satu hari ada 8 tugas, 3 sudah selesai. Berapa tugas yang masih perlu dikerjakan?', ['3', '5', '8', '11'], 1, 'Numerasi'],
]

const technicalByMajor = {
  Perkantoran: [
    ['Kamu diminta merapikan data kontak pada spreadsheet. Fitur yang paling membantu menemukan entri ganda adalah…', ['Mengubah warna lembar kerja', 'Menghapus beberapa baris secara acak', 'Remove duplicates atau pemeriksaan duplikasi', 'Memperbesar ukuran huruf'], 2, 'Pengolahan data'],
    ['Sebelum mengirim undangan rapat, kamu perlu memastikan…', ['Agenda, waktu, peserta, dan tautan/lokasi sudah tepat', 'Semua penerima bisa mengedit kalender', 'Subjek email dibuat kosong', 'Lampiran tidak perlu dibuka'], 0, 'Administrasi'],
    ['Untuk mencari surat tertentu dalam arsip digital, cara terbaik adalah…', ['Membuka file satu per satu tanpa urutan', 'Memakai struktur folder dan penamaan konsisten', 'Menyimpan semua file di desktop', 'Mencari berdasarkan warna ikon'], 1, 'Pengarsipan'],
    ['Rumus spreadsheet untuk menjumlahkan nilai pada sel B2 sampai B8 adalah…', ['=COUNT(B2:B8)', '=SUM(B2:B8)', '=JOIN(B2:B8)', '=SORT(B2:B8)'], 1, 'Spreadsheet'],
    ['Kamu menemukan dua versi dokumen yang berbeda. Sebelum membagikan, kamu sebaiknya…', ['Mengirim keduanya tanpa keterangan', 'Memilih file dengan ukuran terbesar', 'Mengonfirmasi versi final dan mencatat perubahan', 'Menghapus keduanya'], 2, 'Kontrol dokumen'],
  ],
  RPL: [
    ['Saat sebuah fungsi menghasilkan keluaran yang salah, langkah debug yang baik adalah…', ['Mengubah banyak bagian sekaligus', 'Membuat kasus uji kecil dan melacak nilai masukan', 'Menghapus pesan error', 'Mengganti bahasa pemrograman'], 1, 'Debugging'],
    ['Sebelum menggabungkan perubahan kode ke cabang utama, sebaiknya…', ['Menjalankan pemeriksaan dan meminta review', 'Menghapus seluruh riwayat Git', 'Mengubah nama semua variabel', 'Mengabaikan konflik'], 0, 'Kolaborasi kode'],
    ['Untuk menyimpan kata sandi pengguna, praktik yang tepat adalah…', ['Menyimpan teks biasa di database', 'Mengirimkannya ke log aplikasi', 'Menyimpan hash dengan algoritma yang sesuai', 'Menaruhnya di URL'], 2, 'Keamanan aplikasi'],
    ['Jika data dari API berbentuk daftar, cara umum menampilkan setiap item di React adalah…', ['Memetakan daftar ke elemen dengan key stabil', 'Mengubah daftar menjadi satu string HTML', 'Menulis elemen secara manual untuk setiap item', 'Menghapus state'], 0, 'React'],
    ['Ketika endpoint mengembalikan status 500, hal pertama yang perlu diperiksa adalah…', ['Warna tombol di UI', 'Log server dan detail permintaan', 'Resolusi monitor', 'Nama domain email pengguna'], 1, 'API'],
  ],
  TKJ: [
    ['Komputer mendapat alamat IP 169.254.x.x. Hal yang patut diperiksa lebih dulu adalah…', ['Layanan DHCP dan koneksi jaringan', 'Resolusi gambar desktop', 'Versi aplikasi pengolah kata', 'Warna kabel daya'], 0, 'Jaringan'],
    ['Untuk menguji apakah host dapat dijangkau melalui jaringan IP, utilitas yang umum digunakan adalah…', ['ping', 'mkdir', 'format', 'print'], 0, 'Troubleshooting'],
    ['Prinsip least privilege berarti…', ['Semua pengguna menjadi administrator', 'Akses diberikan seperlunya sesuai tugas', 'Kata sandi dibagikan kepada tim', 'Firewall dimatikan saat jam kerja'], 1, 'Keamanan'],
    ['Jika satu perangkat tidak dapat mengakses jaringan sementara perangkat lain normal, langkah awal yang masuk akal adalah…', ['Memeriksa konfigurasi IP dan koneksi perangkat tersebut', 'Mengganti seluruh switch', 'Mematikan semua firewall kantor', 'Menghapus seluruh akun'], 0, 'Diagnostik'],
    ['Backup yang baik seharusnya…', ['Disimpan hanya di perangkat yang sama', 'Diuji pemulihannya secara berkala', 'Tidak memiliki jadwal', 'Dapat diakses semua orang tanpa kontrol'], 1, 'Backup'],
  ],
  DKV: [
    ['Sebelum membuat materi visual, langkah yang membantu menjaga hasil tetap sesuai kebutuhan adalah…', ['Memastikan tujuan, audiens, dan brief', 'Memilih efek sebanyak mungkin', 'Mulai dari ukuran acak', 'Mengabaikan batas penggunaan logo'], 0, 'Brief desain'],
    ['Untuk menjaga teks tetap terbaca pada layar kecil, kamu perlu…', ['Mengurangi kontras', 'Memakai ukuran dan kontras yang memadai', 'Memadatkan semua teks ke satu baris', 'Memakai dekorasi di atas teks'], 1, 'Tipografi'],
    ['Saat menyerahkan file desain untuk cetak, hal penting yang perlu dikonfirmasi adalah…', ['Ukuran, bleed, warna, dan format ekspor', 'Wallpaper komputer penerima', 'Jumlah layer tersembunyi saja', 'Nama akun media sosial'], 0, 'Produksi desain'],
    ['Jika klien meminta perubahan yang bertentangan dengan brief awal, kamu sebaiknya…', ['Menolak tanpa diskusi', 'Menjelaskan dampak dan meminta prioritas yang jelas', 'Mengubahnya diam-diam', 'Menghapus file sumber'], 1, 'Komunikasi visual'],
    ['Penggunaan aset visual pihak lain yang aman dilakukan dengan…', ['Mengambil dari hasil pencarian apa saja', 'Memeriksa lisensi dan mencatat atribusi bila disyaratkan', 'Menghapus watermark', 'Mengaku sebagai pembuatnya'], 1, 'Hak penggunaan'],
  ],
  'Pemasaran/Marketing': [
    ['Sebelum membuat kampanye, informasi awal paling penting adalah…', ['Tujuan, audiens, pesan, dan ukuran keberhasilan', 'Warna favorit tim saja', 'Jumlah perangkat di kantor', 'Jam pulang setiap anggota'], 0, 'Strategi kampanye'],
    ['Metrik yang menunjukkan persentase orang yang mengeklik dari jumlah tayangan adalah…', ['CTR', 'CPU', 'RAM', 'DNS'], 0, 'Analitik'],
    ['Jika kampanye mendapat banyak klik tetapi sedikit konversi, langkah terbaik adalah…', ['Memeriksa kesesuaian pesan, landing page, dan audiens', 'Menghapus semua data', 'Menggandakan anggaran tanpa evaluasi', 'Mengubah logo saja'], 0, 'Optimasi'],
    ['Untuk membandingkan dua versi pesan secara adil, kamu dapat…', ['Mengubah semua variabel sekaligus', 'Melakukan A/B test dengan satu variabel utama', 'Menghentikan pencatatan hasil', 'Memilih hasil yang disukai pribadi'], 1, 'Eksperimen'],
    ['Data pelanggan untuk kampanye seharusnya digunakan dengan…', ['Persetujuan dan tujuan yang jelas', 'Dibagikan ke semua pihak', 'Dikirim ke akun pribadi', 'Tanpa pembatasan akses'], 0, 'Etika data'],
  ],
}

const professionalPrompts = [
  ['Rekan tim meminta bantuan saat kamu juga memiliki tenggat. Respons terbaik adalah…', ['Menolak tanpa penjelasan', 'Menjelaskan kapasitasmu dan menyepakati bantuan yang realistis', 'Mengambil alih semua pekerjaannya', 'Tidak membalas pesan'], 1, 'Kolaborasi'],
  ['Kamu menerima masukan atas hasil kerjamu. Sikap yang paling membantu adalah…', ['Mendengarkan, meminta contoh bila perlu, lalu memperbaiki', 'Langsung membantah semuanya', 'Menghapus hasil kerja', 'Menyalahkan pemberi masukan'], 0, 'Menerima umpan balik'],
  ['Kamu sadar telah membuat kesalahan yang berdampak pada tugas tim. Kamu sebaiknya…', ['Menyembunyikannya', 'Segera memberi tahu pihak terkait dan mengusulkan perbaikan', 'Menunggu sampai ditemukan orang lain', 'Menghapus bukti pekerjaan'], 1, 'Tanggung jawab'],
  ['Informasi kerja yang bersifat rahasia sebaiknya…', ['Dibagikan di media sosial', 'Dikirim ke grup publik', 'Dijaga dan hanya dibagikan kepada pihak berwenang', 'Disimpan di perangkat umum tanpa kunci'], 2, 'Integritas'],
  ['Agar kemampuan kerja terus berkembang, kebiasaan yang baik adalah…', ['Menghindari tugas baru', 'Mengevaluasi hasil, meminta umpan balik, dan berlatih', 'Menunggu penilaian tahunan', 'Mengulang cara lama tanpa melihat hasil'], 1, 'Pengembangan diri'],
]

const toQuestion = (major, section, [prompt, options, answer, skill], index) => ({
  id: `${major}-${section}-${index + 1}`,
  major,
  section,
  prompt,
  options,
  answer,
  skill,
})

export const sampleQuestionBank = majors.flatMap((major) => sections.flatMap(({ id: section }) => {
  const source = section === 'Dasar' ? basicPrompts : section === 'Teknis' ? technicalByMajor[major] : professionalPrompts
  return source.map((item, index) => toQuestion(major, section, item, index))
}))
