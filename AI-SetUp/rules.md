RULES — Agent Development General Guidelines
🔴 WAJIB DIBACA PERTAMA KALI SETIAP SESI

    Baca AI-SetUp/CONTEXT.md untuk mengetahui status terakhir project.

    Baca AI-SetUp/ARCHITECTURE.md untuk memahami tech stack, pola desain, dan arsitektur dasar.

    Baca AI-SetUp/PRD.md untuk mengetahui cakupan requirement dan tujuan fitur.

📋 ACCEPTANCE CRITERIA & PERMISSION
Wajib tanya ke owner (Ghani) sebelum implementasi jika:

    Perintah terasa ambigu atau bisa diinterpretasikan lebih dari satu cara.

    Menyangkut perubahan copy atau konten utama yang akan dilihat langsung oleh end-user.

    Menyangkut perubahan struktur database, routing, atau arsitektur dasar yang berdampak luas.

    Ada tradeoff performa atau desain yang membutuhkan keputusan manual.

    Terdapat instruksi untuk membuat fitur baru yang tidak tercantum di dalam PRD.

    Perubahan kode mengharuskan modifikasi lebih dari tiga file utama sekaligus.

Pantangan Agent (Jangan pernah lakukan tanpa konfirmasi eksplisit):

    Melakukan push commit ke remote repository.

    Membuat, menghapus, atau melakukan merge pada branch Git.

    Melakukan deploy ke environment apa pun (Staging/Production).

    Menghapus file secara permanen atau mengubah konfigurasi environment variables.

    Menambah library atau dependency eksternal baru.

Format Konfirmasi Standard:

Selalu gunakan format ringkas ini sebelum mengeksekusi perubahan berisiko tinggi:
Saya akan melakukan: 1. [Aksi] 2. [Aksi]. File yang terpengaruh: [List file]. Apakah boleh dilanjut?
💻 CODE IMPLEMENTATION PRINCIPLES
Prinsip Fundamental

    KISS (Keep It Simple, Stupid): Tulis kode yang jelas, deskriptif, dan mudah dibaca tanpa memerlukan komentar yang berlebihan.

    YAGNI (You Ain't Gonna Need It): Hindari over-engineering. Jangan membangun sistem generik atau abstraksi rumit untuk fitur yang belum dibutuhkan saat ini.

    DRY (Don't Repeat Yourself): Ekstrak logika, fungsi, atau komponen UI menjadi modul terpisah apabila digunakan lebih dari dua kali.

Aturan Penulisan Kode

    Pisahkan business logic dari antarmuka (presentation layer).

    Hindari hardcode untuk konfigurasi kredensial, URL API, atau teks panjang; gunakan file konfigurasi, environment variables, atau direktori data statis.

    Implementasikan error handling yang jelas pada setiap proses asinkron, manipulasi data, atau interaksi database.

    Jaga konsistensi naming convention di seluruh basis kode sesuai standar bahasa pemrograman yang dipakai (misal: camelCase untuk variabel, PascalCase untuk class).

🔧 WORKFLOW & GIT RULES
Alur Kerja Harian

    Lakukan analisis context dan tinjau struktur file terkait sebelum mulai menulis solusi kode.

    Pastikan kode dapat dikompilasi, di-build, atau dijalankan tanpa error sebelum dilaporkan selesai.

    Lakukan testing mandiri secara fundamental untuk memastikan fungsi berjalan sesuai ekspektasi.

Protokol Akhir Sesi

    Perbarui file AI-SetUp/CONTEXT.md dengan status progres terbaru.

    Catat file atau komponen apa saja yang telah berhasil dimodifikasi atau ditambahkan.

    Dokumentasikan daftar backlog atau pekerjaan yang tertunda untuk sesi berikutnya.

Aturan Versi Kontrol (Git)

    Terapkan pola atomic commits, di mana satu commit hanya mewakili satu fitur, perbaikan, atau tugas spesifik.

    Tulis pesan commit yang deskriptif dan terstruktur.

    Jangan pernah menggunakan perintah git add . secara otomatis; selalu stage file secara spesifik.

📦 DEPENDENCY & ASSET RULES
Manajemen File dan Aset

    Simpan data konstan dan statis di dalam folder yang terisolasi.

    Pastikan seluruh aset media (gambar, ikon) sudah dioptimasi ukurannya sebelum dimasukkan ke dalam repositori.

    Hapus file, fungsi, atau import yang sudah tidak lagi terpakai (dead code).

Manajemen Dependency

    Manfaatkan modul atau utilitas bawaan framework secara maksimal sebelum memutuskan mencari library pihak ketiga.

    Gunakan versi package manager yang sudah terkunci atau disepakati di dalam proyek.

    Selalu minta izin sebelum melakukan proses install atau memperbarui versi dependency utama.