/* ==========================================================
   KONFIGURASI FIREBASE untuk mode "Main Bareng"
   ----------------------------------------------------------
   1. Buka https://console.firebase.google.com  > Add project
   2. Build > Realtime Database > Create Database
      (lokasi: asia-southeast1 / Singapore)
   3. Project settings (ikon gerigi) > General > Your apps >
      tambah app Web (</>), lalu salin firebaseConfig ke bawah.
      Pastikan databaseURL ikut tersalin.
   4. Realtime Database > Rules: tempel isi file
      database.rules.json (ada di folder field-bd) > Publish.
   Selama databaseURL masih kosong, menu Main Bareng akan
   menampilkan "Server belum dikonfigurasi".
   ========================================================== */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBwXEFnLj6cOQoSHdDgVN1NlDaMz-pORLM",
  authDomain: "field-4ef8a.firebaseapp.com",
  databaseURL: "https://field-4ef8a-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "field-4ef8a",
  storageBucket: "field-4ef8a.firebasestorage.app",
  messagingSenderId: "947335591108",
  appId: "1:947335591108:web:bc56dd458ab241917c0591"
};

/* Server ICE untuk voice chat (WebRTC). STUN gratis Google dipakai default.
   Kalau suara sering gagal tersambung di jaringan seluler, tambahkan server TURN, contoh:
   { urls: "turn:alamat-turn:3478", username: "user", credential: "pass" } */
window.ICE_SERVERS = [
  { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] }
];
