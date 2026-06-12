# Portfolio M. Labib Irfani

Portfolio personal berbasis **React.js + Tailwind CSS + Vite**.

## Cara Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan development server
```bash
npm run dev
```

Buka browser di `http://localhost:5173`

### 3. Build untuk production
```bash
npm run build
```

Hasil build ada di folder `dist/`.

---

## Struktur Folder

```
portfolio-react/
├── src/
│   ├── assets/
│   │   └── foto.jpg          ← foto profil
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── hooks/
│   │   └── useReveal.js      ← custom hook scroll animation
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

---

## Kustomisasi

### Ganti Foto Profil
Ganti file `src/assets/foto.jpg` dengan foto Anda sendiri.

### Ganti Warna Tema
Edit file `tailwind.config.js`, ubah bagian `colors`:
```js
sage: { DEFAULT: '#4A5D4E' },   // hijau aksen
terra: { DEFAULT: '#A87C66' },  // terracotta aksen
```

### Ganti Data Project
Edit array `projects` di `src/components/Projects.jsx`.

### Ganti Kontak
Edit array `contacts` di `src/components/Contact.jsx`:
- Ubah nomor WhatsApp
- Ubah alamat email
- Ubah username GitHub

---

## Tech Stack

- **React.js** 18
- **Tailwind CSS** 3
- **Vite** 5
- **Google Fonts** — Inter + DM Serif Display
