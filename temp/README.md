# Website Kelas XII H — MAN 2 Hulu Sungai Utara

Website statis multi-halaman dengan tampilan modern, akses publik, dan satu admin utama.

## Isi proyek
- Beranda, jadwal, anggota (35 siswa), struktur, tugas, pengumuman, agenda, galeri.
- Dashboard admin untuk mengelola tugas, pengumuman, agenda, galeri, struktur, dan jadwal.
- Firebase Authentication + Cloud Firestore untuk sinkronisasi lintas perangkat.
- Siap di-host di GitHub Pages.

## Penting sebelum publikasi
Proyek belum dapat melakukan sinkronisasi online sampai Firebase milik pemilik website dikonfigurasi. Jangan mengisi password di kode.

### 1. Buat proyek Firebase
1. Buka https://console.firebase.google.com/ lalu buat project.
2. Tambahkan aplikasi Web dan salin konfigurasi SDK.
3. Aktifkan Authentication > Sign-in method > Email/Password.
4. Buat satu akun admin melalui Authentication > Users > Add user.
5. Simpan email admin dan salin UID akun tersebut. Email admin ini diperlukan untuk fitur **Lupa password**.
6. Buat Cloud Firestore Database.

### 2. Isi konfigurasi
Edit `assets/firebase-config.js`: isi seluruh nilai dari Firebase Web App dan `ADMIN_UID` dengan UID akun admin.
Edit `firestore.rules`: ganti `ISI_UID_ADMIN` dengan UID yang sama. Publish rules tersebut di Firebase Console > Firestore Database > Rules.

### 3. Publikasikan lewat GitHub Pages
1. Buat repository GitHub baru, misalnya `web-kelas-xii-h`.
2. Upload seluruh isi folder proyek ini (bukan folder pembungkusnya). Pastikan `index.html` berada di root repository.
3. Buka Settings > Pages.
4. Pada Build and deployment pilih Deploy from a branch, branch `main`, folder `/ (root)`, lalu Save.
5. Tunggu deployment selesai. GitHub akan memberikan alamat publik.

## Data yang perlu diverifikasi
- Daftar 35 nama dan nomor absen disalin dari ZIP awal. Di file sumber, Muhammad Nafis tertulis absen 23 dan Muhammad Luthfi absen 22. Verifikasi kembali sebelum publikasi.
- Jadwal disalin dari ZIP awal dan belum diverifikasi dengan jadwal resmi terbaru.
- Struktur, agenda, galeri, tugas, dan pengumuman belum memiliki konten awal.
- Wali kelas pada sumber ZIP tertulis Ibu Gita Leona Wulansari, S.Pd.

## Fitur lupa password
Pada halaman `admin/login.html`, isi email admin lalu tekan **Lupa password?**. Firebase Authentication akan mengirim tautan reset ke email tersebut. Buka email dan ikuti tautannya untuk membuat password baru. Periksa folder Spam jika email belum terlihat. Fitur ini hanya bisa dipakai jika email admin masih dapat diakses dan akun sudah dibuat di Firebase Authentication.

## Catatan keamanan
- Hapus/ubah akun admin dari Firebase Console jika aksesnya tidak lagi diperlukan.
- Jangan membagikan password admin. Gunakan password unik dan aktifkan perlindungan akun Google/email.
- Rules Firestore membatasi semua penulisan hanya pada UID admin utama. Semua data yang dipublikasikan dapat dibaca publik.
- Hindari mengunggah nomor telepon, alamat, atau foto siswa tanpa izin.
