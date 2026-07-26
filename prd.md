# Product Requirements Document

## English Learning Game: Sistem Hybrid Explanation + Quiz

**Versi:** 1.0  
**Tanggal:** 26 Juli 2026

---

## 1. Ringkasan & Visi Produk

### Pernyataan Masalah

Game pembelajaran bahasa saat ini (seperti Duolingo) bergantung pada pengulangan dan pengenalan pola, yang menyebabkan:

- Pengguna menghafal jawaban tanpa memahami aturan grammar
- Retensi turun setelah 3-4 minggu (tidak ada fondasi konseptual)
- Gagal menerapkan pembelajaran ke situasi baru
- Pengguna mencapai plateu dalam pembelajaran

### Solusi: Sistem Pembelajaran Hybrid

Menggabungkan dua pendekatan dalam satu sistem adaptif:

- **Untuk konsep mudah:** Quiz-first (pengenalan pola, cepat)
- **Untuk konsep sulit:** Explanation-first (bangun pemahaman dulu)
- **Adaptif:** Lacak performa dan sesuaikan routing seiring waktu

**Hasil yang diharapkan:** Pengguna memahami grammar/vocabulary secara mendalam DAN mempertahankan pengetahuan melalui gamifikasi.

---

## 2. Pengalaman Pengguna & Alur Pembelajaran

### 2.1 Logika Pemilihan Path

Saat pengguna memulai lesson baru, sistem menentukan alur mana yang digunakan:

| Tingkat Kesulitan                     | Path Default      | Kapan Override                                           |
| ------------------------------------- | ----------------- | -------------------------------------------------------- |
| Mudah (vocab, pola sederhana)         | Quiz-first        | Jika pengguna gagal 2+ kali pada konsep serupa           |
| Sedang (phrasal verbs, past tense)    | Hybrid            | Berdasarkan riwayat engagement                           |
| Sulit (subjunctive, grammar kompleks) | Explanation-first | Jika pengguna skip 3+ penjelasan, coba quiz-first sekali |

### 2.2 Alur Quiz-First (Konsep Mudah)

**Urutan:**

1. Pengguna melihat pertanyaan quiz (isi kosong, pilihan ganda, match)
2. Pengguna mencoba menjawab
3. Feedback langsung: ✓ Benar / ✗ Salah
4. Penjelasan muncul setelah quiz (opsional, runtuh secara default)
5. Streak/poin diberikan, lanjut ke lesson berikutnya

**Konten penjelasan yang ditampilkan setelah quiz:**

- Mengapa jawaban pengguna benar/salah
- Ringkasan aturan (1-2 kalimat)
- Contoh serupa
- Opsional: Link "Pelajari lebih lanjut" ke halaman grammar detail

### 2.3 Alur Explanation-First (Konsep Sulit)

**Urutan:**

1. Mini-lesson muncul (30-60 detik)
   - Penjelasan aturan (jelas, 1-2 kalimat)
   - 2-3 contoh konkret (benar vs salah)
   - Opsional: Animasi/visual menunjukkan konsep
2. Pengguna klik "Siap?" atau "Lanjut" untuk melanjutkan
3. Pertanyaan quiz muncul
4. Pengguna menjawab
5. Feedback dengan link kembali ke aturan jika salah
6. Streak/poin diberikan

**Struktur konten mini-lesson:**

- **Judul:** "Konsep hari ini: [nama konsep]"
- **Aturan:** Penjelasan bahasa Inggris sederhana
- **Contoh:** 2-3 perbandingan berdampingan (salah vs benar)
- **Konteks:** Kapan/mengapa menggunakan konsep ini
- **Petunjuk visual:** Opsional warna-kode atau highlight

---

## 3. Fitur Inti & Requirement

### 3.1 Manajemen Lesson

- Lesson diorganisir berdasarkan kesulitan: Pemula, Menengah, Lanjutan
- Setiap lesson memiliki satu konsep utama (present tense, preposisi, dll)
- Setiap konsep memiliki rating kesulitan: Mudah (1), Sedang (2), Sulit (3)
- Lesson dapat dikunci/dibuka berdasarkan progress
- Pengguna dapat mengulang lesson kapan saja (tanpa penalti)

### 3.2 Sistem Quiz

**Tipe pertanyaan:**

- Fill-in-the-blank (pengguna mengetik jawaban)
- Multiple choice (pengguna memilih dari 4 opsi)
- Match words to definitions (pasangkan kata dengan definisi)
- Drag-and-drop (atur ulang kata dalam kalimat)
- Listen & choose (matching pronunciation audio)
- Translate (ubah English ke target atau sebaliknya)

**Perilaku quiz:**

- Setiap lesson = 5-7 pertanyaan (dapat disesuaikan)
- Pengguna harus menjawab minimal 4/5 dengan benar untuk "lulus"
- Jika gagal: Bisa coba lagi segera atau kembali nanti
- Tidak ada batas waktu (tapi timer opsional untuk pengguna advanced)
- Sistem hint: 1-2 hint per lesson (opsional)
- Tipe hint: Tampilkan definisi, Tampilkan contoh serupa, Eliminate option

### 3.3 Gamifikasi & Progression

- **Daily Streak:** Lacak hari berturut-turut berlatih (counter visual)
- **Poin:** 10 poin per quiz, bonus poin untuk jawaban benar di percobaan pertama
- **Level:** Level pengguna naik per 100 poin (milestone visual)
- **Badge:** Buka untuk achievement (streak 5 hari, kuasai konsep, dll)
- **Progress bar:** Visualisasi penyelesaian lesson per section
- **Leaderboard:** Opsional (tampilkan ranking pengguna, tidak wajib untuk MVP)

### 3.4 Adaptive Learning Engine

Sistem melacak perilaku pengguna dan menyesuaikan lesson di masa depan:

- **Lacak per lesson:** Kebenaran percobaan pertama, waktu yang dihabiskan, penjelasan dibaca/skip
- **Retention test:** 3-7 hari kemudian, quiz ulang konsep yang sama (spaced repetition)
- **Adjustment kesulitan:** Jika pengguna gagal konsep sulit konsisten, kurangi kesulitan next time
- **Adjustment penjelasan:** Jika pengguna skip penjelasan > 50%, buat penjelasan lebih pendek; jika dibaca penuh, perluas konten
- **Concept clustering:** Jika pengguna gagal grammar, mungkin suggest lebih banyak foundation lessons sebelum advance

### 3.5 Dashboard & Analytics Pengguna

- **Homepage:** Streak saat ini, total poin, level sekarang, lesson diselesaikan
- **Daftar lesson:** Status terkunci/terbuka, % completion per section, indikator kesulitan
- **Halaman profil:** Tampilkan badge, achievement, riwayat pembelajaran
- **Statistik:** Kata yang dipelajari, konsep yang dikuasai, area lemah
- **Opsional:** Email laporan pembelajaran mingguan

---

## 4. Content Requirements

### 4.1 Struktur Konten Lesson

Setiap lesson berisi:

- Nama konsep (mis. "Present Perfect Tense")
- Rating kesulitan (Mudah/Sedang/Sulit)
- Konten penjelasan (aturan, contoh, konteks)
- 5-7 pertanyaan quiz dengan kunci jawaban
- Waktu yang diharapkan untuk menyelesaikan: 3-7 menit

### 4.2 Standar Kualitas Penjelasan

- Aturan dinyatakan dalam 1-2 kalimat sederhana (hindari jargon)
- Minimal 2 pasangan contoh: Satu benar, satu salah dengan penjelasan
- Bantuan visual opsional tapi dianjurkan (highlight warna, ikon, animasi)
- Konteks: Jelaskan kapan/mengapa menggunakan konsep ini dalam kehidupan nyata
- Pemformatan konsisten di semua lesson

### 4.3 Kualitas Pertanyaan Quiz

- Pertanyaan menguji konsep spesifik (tidak ambigu)
- Opsi salah yang masuk akal (mengajarkan perbedaan)
- Progression kesulitan: Mulai mudah, semakin sulit di pertanyaan kemudian
- Variasi dalam tipe pertanyaan per lesson (tidak semua fill-blank)
- Konteks dunia nyata: Pertanyaan menggunakan English autentik

### 4.4 Format Data Konten

Semua konten lesson/quiz disimpan sebagai struktur data JSON atau JavaScript. Format akan diselesaikan, tapi meliputi:

- **Metadata lesson:** id, title, difficulty, section
- **Kolom penjelasan:** rule text, examples array, visual hints
- **Array pertanyaan quiz:** question, type, options, correct_answer, explanation
- **Kolom opsional:** video_url, pronunciation_url, related_concepts

---

## 5. Constraint Teknis & Stack

### 5.1 Frontend Stack

- HTML + CSS + JavaScript (vanilla, tanpa framework seperti React)
- Responsive design: Berfungsi di desktop, tablet, mobile
- Tidak ada dependency eksternal kecuali utilities minimal (mis. audio playback API)
- Local storage untuk data session pengguna (progress, streak, dll)
- Opsional: Service workers untuk mode offline

### 5.2 Penyimpanan Data

- **Konten (lesson, quiz):** JSON/JavaScript objects embedded di app atau loaded dari file JSON
- **Data pengguna (progress, scores):** Browser localStorage untuk MVP; dapat migrasi ke backend nanti
- **Tidak ada server backend yang diperlukan untuk MVP**
- **Future:** Dapat tambah backend (Node/Express) untuk cloud save, analytics, dll

### 5.3 Browser Support

- Chrome, Firefox, Safari, Edge (versi terbaru)
- Mobile browsers (iOS Safari, Chrome Android)
- Minimum: ES6 JavaScript support

---

## 6. MVP Scope (Phase 1)

### Apa yang Termasuk

- 1 section: Beginner English (12-15 lesson)
- Covers: Basic vocabulary, present tense, common phrases
- Tipe quiz: Multiple choice, fill-blank, match (simple saja)
- Hybrid routing: Easy vs Hard concept detection + path selection
- Gamification: Streak counter, poin, simple level system
- Adaptive basics: Lacak performance pengguna, adjust difficulty
- UI: Clean, minimal, mobile-responsive
- Tanpa leaderboard, tanpa social features, tanpa audio untuk MVP

### Apa yang Out of Scope

- Multiple language sections (tambah setelah MVP validation)
- Audio pronunciation (bisa tambah nanti)
- Video explanations (gunakan text + simple visuals saja)
- Spaced repetition advanced (implementasi basic version saja)
- Advanced analytics dashboard
- Backend/cloud sync
- Social features (sharing, multiplayer)
- AI-powered feedback

---

## 7. Metrik Sukses & Validasi

- **User retention:** 50%+ pengguna kembali setelah 3 hari
- **Engagement:** Rata-rata 5+ menit per session
- **Quiz performance:** 70%+ accuracy rata-rata setelah penjelasan
- **Concept mastery:** Pengguna bisa explain konsep yang dipelajari 1 minggu kemudian
- **User satisfaction:** 4/5 bintang dalam feedback (kualitatif)
- **Transfer:** Pengguna bisa apply konsep ke contoh baru (bukan di lesson)

---

## 8. Roadmap Masa Depan (Phase 2+)

- **Phase 2:** Tambah section Intermediate & Advanced
- **Phase 3:** Audio pronunciation & speaking practice
- **Phase 4:** Backend cloud sync + user accounts
- **Phase 5:** AI-powered conversation partner (chatbot)
- **Phase 6:** Advanced adaptive learning (ML recommendations)
- **Phase 7:** Social leaderboard & community features

---

## Appendix A: Contoh Struktur Data Lesson (Format JSON)

```json
{
  "lesson_id": "pres_simple_001",
  "title": "Present Simple Tense",
  "section": "Beginner",
  "difficulty": "medium",
  "explanation": {
    "rule": "Gunakan present simple untuk kebiasaan, fakta, tindakan berulang.",
    "examples": [
      {
        "correct": "I go to school every day",
        "incorrect": "I am going to school every day",
        "note": "Untuk kebiasaan, gunakan present simple bukan continuous"
      },
      {
        "correct": "She plays tennis",
        "incorrect": "She is playing tennis (ketika berulang)",
        "note": "Tennis adalah aktivitas regular, bukan sedang terjadi sekarang"
      }
    ],
    "context": "Gunakan untuk rutinitas, bukan tindakan yang sedang berlangsung saat ini"
  },
  "quiz": [
    {
      "question": "Isi kosong: He ___ (to eat) breakfast at 7am",
      "type": "fill_blank",
      "correct_answer": "eats",
      "options": ["eat", "eats", "ate", "is eating"],
      "explanation": "3rd person singular + present simple = verb + s"
    },
    {
      "question": "Pilih jawaban benar: Apa yang aku lakukan setiap hari?",
      "type": "multiple_choice",
      "options": [
        "I am studying English",
        "I study English",
        "I am study English",
        "I studies English"
      ],
      "correct_answer": "I study English",
      "explanation": "Untuk kebiasaan (setiap hari), gunakan present simple tanpa 'am'"
    }
  ]
}
```

---

## Appendix B: Contoh Model Progress Pengguna (Format JSON)

```json
{
  "user_id": "user_123",
  "current_level": 3,
  "total_points": 320,
  "streak_days": 5,
  "lessons_completed": 8,
  "lesson_history": [
    {
      "lesson_id": "vocab_001",
      "completed_date": "2024-01-15",
      "attempts": 1,
      "first_attempt_correct": true,
      "explanation_read": false,
      "time_spent_seconds": 180,
      "retention_score": 0.85,
      "path_used": "quiz_first"
    },
    {
      "lesson_id": "grammar_002",
      "completed_date": "2024-01-15",
      "attempts": 2,
      "first_attempt_correct": false,
      "explanation_read": true,
      "time_spent_on_explanation": 45,
      "retention_score": 0.72,
      "path_used": "explanation_first"
    },
    {
      "lesson_id": "grammar_002_retry",
      "completed_date": "2024-01-17",
      "attempts": 1,
      "first_attempt_correct": true,
      "explanation_read": false,
      "retention_score": 0.88,
      "path_used": "quiz_first"
    }
  ],
  "weak_areas": ["subjunctive_mood", "complex_sentences"],
  "mastered_concepts": ["present_simple", "basic_vocabulary"]
}
```

---

## Appendix C: Keputusan Data Format (TBD)

Berikut opsi untuk format data konten:

### Opsi 1: JSON Files (Recommended untuk MVP)

**Pros:**
- Mudah diparse di browser
- Mudah di-edit dan version control
- Tidak perlu build step
- Struktur jelas dan standard

**Cons:**
- Sedikit lebih verbose

**Contoh loading:**
```javascript
const lessons = await fetch('/data/lessons.json').then(r => r.json());
```

### Opsi 2: JavaScript Objects (Hardcoded)

**Pros:**
- Cepat, tidak ada async loading
- Bisa pakai JavaScript features (functions, computed properties)

**Cons:**
- Lebih sulit untuk dynamic updates nanti

**Contoh:**
```javascript
const lessons = {
  "pres_simple_001": {
    // lesson data
  }
};
```

### Opsi 3: CSV/Google Sheets (Untuk content management)

**Pros:**
- Non-technical team bisa edit content
- Easy collaboration

**Cons:**
- Perlu parser custom
- Harder untuk structure kompleks

---

**Rekomendasi:** Gunakan Opsi 1 (JSON Files) untuk MVP. Simple, effective, dan mudah scale ke backend nanti.

---

## End of Document

**Last Updated:** 26 Juli 2026  
**Status:** Draft - Menunggu review tim