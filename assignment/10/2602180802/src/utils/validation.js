// Manual validation (selain HTML5 validation di atribut input)

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email) {
  if (!email.trim()) return "Email wajib diisi.";
  if (!EMAIL_REGEX.test(email.trim())) return "Format email tidak valid.";
  return "";
}

export function validatePassword(password) {
  if (!password) return "Password wajib diisi.";
  if (password.length < 8) return "Password minimal 8 karakter.";
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return "Password harus mengandung huruf dan angka.";
  }
  return "";
}

export function validateName(name) {
  const trimmed = name.trim();
  if (!trimmed) return "Nama wajib diisi.";
  if (trimmed.length < 2) return "Nama minimal 2 karakter.";
  if (trimmed.length > 50) return "Nama maksimal 50 karakter.";
  return "";
}

export function validateConfirmPassword(password, confirm) {
  if (!confirm) return "Konfirmasi password wajib diisi.";
  if (password !== confirm) return "Konfirmasi password tidak sama.";
  return "";
}

// Ubah kode error Firebase menjadi pesan yang mudah dipahami
export function getAuthErrorMessage(error) {
  switch (error?.code) {
    case "auth/email-already-in-use":
      return "Email sudah terdaftar. Silakan login.";
    case "auth/invalid-email":
      return "Format email tidak valid.";
    case "auth/weak-password":
      return "Password terlalu lemah.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Email atau password salah.";
    case "auth/too-many-requests":
      return "Terlalu banyak percobaan. Coba lagi beberapa saat.";
    case "auth/network-request-failed":
      return "Koneksi bermasalah. Periksa internet kamu.";
    case "permission-denied":
      return "Akses ditolak oleh Firestore Security Rules.";
    default:
      return "Terjadi kesalahan. Silakan coba lagi.";
  }
}
