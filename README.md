# Capibaya & CapyVault (PWA)

Aplikasi tabungan bareng Timtam & Noya. Tahap ini mencakup **langkah 1 dan 2 MVP**:
kerangka proyek, token warna, maskot Capibaya, login Google, buat vault, dan undang pasangan lewat kode/tautan.
Mood harian, Checklist, dan Dashboard menyusul (langkah 3-5).

## Menjalankan di komputer

1. Pasang Node.js 20 atau lebih baru.
2. Di folder ini: `npm install`
3. Buat proyek di [Firebase Console](https://console.firebase.google.com):
   - Tambah aplikasi **Web**, salin konfigurasinya.
   - Authentication > Sign-in method > aktifkan **Google**.
   - Authentication > Settings > Authorized domains > tambahkan domain Vercel kamu.
   - Firestore Database > buat database, lalu tempel isi `firestore.rules` di tab Rules dan Publish.
4. Salin `.env.example` menjadi `.env.local` dan isi 4 nilainya.
5. `npm run dev`, buka alamat yang tampil.

## Deploy ke Vercel

1. Dorong folder ini ke repositori Git.
2. Di Vercel: Import project (preset Vite).
3. Environment Variables: isi 4 variabel `VITE_FIREBASE_*` yang sama.
4. Deploy. Buka alamatnya di Chrome Android > menu > **Install app** / **Tambahkan ke layar utama**.

## Struktur

- `src/styles/tokens.css` : token warna dari variabel FigCraft "Warna Capibaya".
- `src/components/Capibaya.jsx` : maskot vektor dengan 7 ekspresi (senang, kalem, semangat, cemas, capek, gabut, netral).
- `src/lib/vault.js` : buat vault, kode undangan, gabung vault.
- `src/screens/Onboarding.jsx` : layar Onboarding & Pairing.
- `src/screens/Beranda.jsx` : sementara, ringkasan vault dan status pasangan.
- `firestore.rules` : aturan keamanan (vault maksimal 2 anggota, hanya anggota yang bisa baca).

## Model data (Firestore)

- `users/{uid}` : `{ vaultId }`
- `vaults/{vaultId}` : `{ members[], memberNames{}, setoranPerBulan, bulanMulai, inviteCode, roundNumber, createdAt }`
- `invites/{kode}` : `{ vaultId, createdBy, createdAt }`

## Catatan

- Kode ini belum dijalankan atau diuji di sini (tidak ada akses internet untuk `npm install`). Jalankan dulu dan laporkan galat yang muncul.
- Periksa aturan Firestore di Firebase Rules Playground sebelum dipakai untuk data sungguhan.
- Cek kuota dan harga Firebase terkini di situs resminya.
"# capibayaa" 
