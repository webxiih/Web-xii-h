// Konfigurasi aplikasi Web Firebase untuk website XII-H.
export const firebaseConfig = {
  apiKey: "AIzaSyA4PvK13-072Cnjbj6F_JRN4bL6gt9ogTE",
  authDomain: "web-xii-h.firebaseapp.com",
  projectId: "web-xii-h",
  storageBucket: "web-xii-h.firebasestorage.app",
  messagingSenderId: "365628336257",
  appId: "1:365628336257:web:e9181e35328200e5e44580"
};
// Isi UID akun admin utama setelah akun dibuat di Firebase Authentication.
export const ADMIN_UID = "ISI_UID_ADMIN";
export const firebaseReady = Object.values(firebaseConfig).every(v => v && !String(v).startsWith("ISI_")) && !ADMIN_UID.startsWith("ISI_");
