// Isi dari Firebase Console > Project settings > Your apps > SDK setup and configuration.
export const firebaseConfig = {
  apiKey: "ISI_API_KEY",
  authDomain: "ISI_PROJECT_ID.firebaseapp.com",
  projectId: "ISI_PROJECT_ID",
  storageBucket: "ISI_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "ISI_SENDER_ID",
  appId: "ISI_APP_ID"
};
// Isi UID akun admin utama setelah akun dibuat di Firebase Authentication.
export const ADMIN_UID = "ISI_UID_ADMIN";
export const firebaseReady = Object.values(firebaseConfig).every(v => v && !String(v).startsWith("ISI_")) && !ADMIN_UID.startsWith("ISI_");
