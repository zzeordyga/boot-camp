# Case 10 — Authentication, Authorization & Route Protection (Firebase)

Muhammad Evran Khadafi — NIM 2602180802

Stack: React (Vite) + React Router v6 + Firebase Authentication + Cloud Firestore.

## Fitur

| Kebutuhan case | Implementasi |
| --- | --- |
| Register & login email/password | `src/pages/Register.jsx`, `src/pages/Login.jsx` (Firebase Auth, hash password otomatis) |
| Logout | Tombol di `Navbar.jsx` (`signOut`) |
| Role disimpan di Firestore | Collection `users/{uid}` → `{ name, email, role, createdAt }` |
| Fetch role setelah login | `src/context/AuthContext.jsx` (`onAuthStateChanged` + `onSnapshot`) |
| `/user/profile` hanya untuk user login | `ProtectedRoute.jsx` |
| `/admin/dashboard` hanya untuk admin | `RoleRoute.jsx` (`allowedRoles={["admin"]}`) |
| Security Rules berbasis role | `firestore.rules` |
| Validasi form | HTML5 (`required`, `type=email`, `minLength`) + manual (`src/utils/validation.js`) + validasi di Rules |
| Auth persistence | Checkbox "Ingat saya" → `browserLocalPersistence` / `browserSessionPersistence` |

## Cara menjalankan

1. Buat project di [Firebase Console](https://console.firebase.google.com).
2. **Authentication** → Sign-in method → aktifkan **Email/Password**.
3. **Firestore Database** → Create database.
4. **Firestore → Rules** → tempel isi `firestore.rules` lalu **Publish**.
5. Project settings → Your apps → tambah **Web app**, salin config.
6. Salin `.env.example` menjadi `.env`, isi dengan config tadi.
7. Jalankan:

```bash
npm install
npm run dev
```

## Membuat admin pertama

Register dari aplikasi **selalu** menghasilkan role `user` (Security Rules menolak role lain),
sehingga tidak ada yang bisa mendaftar sebagai admin lewat client.

Untuk membuat admin pertama:
1. Register akun lewat aplikasi.
2. Buka Firebase Console → Firestore → `users` → dokumen akun tersebut.
3. Ubah field `role` dari `user` menjadi `admin`.
4. Refresh/login ulang → menu **Admin Dashboard** muncul. Admin berikutnya bisa dipromosikan dari dashboard.

## Skenario pengujian

- Belum login buka `/user/profile` atau `/admin/dashboard` → diarahkan ke `/login`.
- Login sebagai `user` lalu buka `/admin/dashboard` → diarahkan ke `/unauthorized` (403).
- Login sebagai `admin` → bisa membuka dashboard dan mengubah role user lain.
- Sudah login lalu buka `/login` → otomatis diarahkan ke halaman sesuai role.
- Form: email tidak valid, password < 8 karakter / tanpa angka, konfirmasi password beda → muncul pesan error.
- Security Rules: user biasa yang mencoba membaca `users` milik orang lain atau mengubah `role` ditolak (`permission-denied`).
