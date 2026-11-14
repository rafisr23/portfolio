# Abdur Rafi Syach Ridwan, Portfolio

Website portofolio pribadi, dibuat dengan React 18, Vite, dan Tailwind CSS.

## Menjalankan secara lokal

```bash
npm install
npm run dev      # development server
npm run build    # build production ke folder dist/
npm run preview  # menjalankan hasil build
```

## Struktur konten

Urutan section: About, Skills, Experience, Projects, Education, Contact.

Semua konten ada di `src/data/portfolioData.js`. Sumber kebenarannya adalah CV di `public/cv.pdf`. Kalau CV berubah, perbarui file data itu juga.

- `curatedExperience`: pengalaman kerja. `summary` berisi deskripsi singkat yang dirangkum dari poin CV, bukan salinan penuh.
- `skills`: kategori mengikuti CV. Logo tiap teknologi dipetakan di `src/components/TechIcon.jsx` (logo dari `simple-icons`, konsep dari `lucide-react`, monogram jika logonya tidak ada). Kalau menambah skill baru, tambahkan juga pemetaannya di file itu.
- `curatedProjects`: proyek dan screenshot di `public/images/`. Proyek pertama tampil sebagai kartu unggulan yang lebar; sisanya grid 2 kolom. Beri `wide: true` untuk screenshot yang sangat lebar supaya bingkainya di modal detail ikut melebar.
- `educationAndLeadership`: pendidikan, organisasi, dan publikasi riset.

## Tema

Default-nya light. Pilihan dark disimpan di `localStorage` dan diterapkan oleh script kecil di `index.html` sebelum halaman dirender, supaya tidak ada kedipan.

Token warna (light dan dark) ada di bagian atas `src/index.css`. Section bisa memakai pita warna lewat prop `tone` di `Section.jsx` (`paper`, `tint`, atau `deep`). Class `.tone-deep` dan `.tone-tint` memetakan ulang token, jadi komponen di dalamnya otomatis menyesuaikan.

## Animasi

- Hero punya satu animasi masuk saat halaman dibuka (`.hero-line`, `.hero-fade`, `.hero-card`), plus parallax mengikuti pointer.
- Elemen dengan atribut `data-reveal` muncul saat di-scroll (`useScrollReveal` di `App.jsx`). Varian: default (fade-up), `chip`, dan `wipe`.
- GPA menghitung naik lewat `Figure.jsx`. Garis timeline Experience terisi mengikuti scroll.
- Glassmorphism (`.glass` di `index.css`) dipakai sebagai aksen: navbar, kartu core stack di hero, tile Skills, panel Projects, dan kartu email Contact. Elemen `.glow` di belakangnya memberi warna untuk di-blur.
- Semua animasi dimatikan kalau pengguna mengaktifkan `prefers-reduced-motion`.
