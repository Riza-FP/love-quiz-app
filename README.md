# 💖 Love Quiz

Sebuah mini-game kuis cinta interaktif bertema Valentine yang dibuat dengan penuh perasaan.

## Fitur

- 🎬 **Story Mode** — Intro cerita yang romantis sebelum kuis dimulai
- ❤️ **Heart Meter** — Indikator "Level Cinta" pengganti angka biasa
- 💬 **Reaksi Personal** — Respon unik untuk setiap jawaban benar/salah
- 🔓 **Kenangan Terbuka** — Foto kenangan terbuka setelah menjawab dengan benar
- 🎁 **Sistem Hadiah** — Kupon cinta yang bisa diklaim untuk skor tinggi
- 🤫 **Ending Rahasia** — Pesan spesial tersembunyi untuk yang benar-benar kenal!
- 🎊 **Efek Konfeti** — Perayaan di layar hasil

## Tech Stack

- [React 19](https://react.dev/) + [Vite 7](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) — Animasi
- [Lucide React](https://lucide.dev/) — Ikon
- [canvas-confetti](https://www.kirilv.com/canvas-confetti/) — Efek konfeti

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka browser di `http://localhost:5173`

## Struktur Proyek

```
src/
├── components/
│   ├── StartScreen.jsx     # Layar awal
│   ├── StoryScreen.jsx     # Mode cerita/intro
│   ├── QuestionScreen.jsx  # Layar pertanyaan + HeartMeter
│   ├── ReactionScreen.jsx  # Feedback jawaban
│   ├── UnlockScreen.jsx    # Kenangan terbuka (foto)
│   ├── ResultScreen.jsx    # Layar hasil akhir
│   ├── Coupon.jsx          # Kupon hadiah
│   ├── SecretEnding.jsx    # Ending rahasia
│   ├── HeartMeter.jsx      # Progress bar cinta
│   └── FloatingHearts.jsx  # Background animasi
├── data/
│   └── questions.js        # Pertanyaan, cerita & data unlock
└── App.jsx                 # Mesin state utama
public/
├── 1.png ~ 5.png           # Foto kenangan
```

## Kustomisasi

Edit file `src/data/questions.js` untuk mengubah:
- Teks cerita intro (`story` array)
- Pertanyaan, pilihan jawaban, dan kunci jawaban
- Teks reaksi benar/salah
- Foto kenangan yang terbuka setiap fase
- Pesan ending rahasia (`secretMessage`)

---

*Dibuat dengan ❤️ sebagai hadiah cinta yang spesial.*
