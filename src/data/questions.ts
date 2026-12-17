import type { QuizQuestion } from "../types/quiz";

export const questions: QuizQuestion[] = [
  {
    id: 1,
    context: "Besok ada ulangan sejarah dan kamu baru menerima materi satu bab.",
    prompt: "Apa cara pertama yang paling mungkin kamu lakukan?",
    options: [
      { id: "1a", label: "Membuat peta konsep dengan warna dan garis penghubung", style: "visual" },
      { id: "1b", label: "Menceritakan kembali materinya dengan suara keras", style: "auditory" },
      { id: "1c", label: "Menyusun kartu ringkasan lalu mengelompokkannya", style: "kinesthetic" },
    ],
  },
  {
    id: 2,
    context: "Guru menjelaskan proses yang punya beberapa tahapan.",
    prompt: "Hal apa yang paling membantumu mengikuti penjelasan?",
    options: [
      { id: "2a", label: "Diagram alur yang menunjukkan urutan setiap tahap", style: "visual" },
      { id: "2b", label: "Penjelasan lisan dengan contoh yang diceritakan", style: "auditory" },
      { id: "2c", label: "Mencoba sendiri langkah-langkahnya sambil mencatat", style: "kinesthetic" },
    ],
  },
  {
    id: 3,
    context: "Kamu dan teman sekelompok harus menyiapkan presentasi.",
    prompt: "Bagian mana yang paling ingin kamu kerjakan?",
    options: [
      { id: "3a", label: "Merapikan slide, ilustrasi, dan susunan informasi", style: "visual" },
      { id: "3b", label: "Menyampaikan materi dan mengatur alur bicara", style: "auditory" },
      { id: "3c", label: "Membuat demo atau alat peraga untuk ditunjukkan", style: "kinesthetic" },
    ],
  },
  {
    id: 4,
    context: "Ada istilah baru yang sulit kamu ingat.",
    prompt: "Strategi mana yang biasanya paling terasa membantu?",
    options: [
      { id: "4a", label: "Menulis istilahnya besar-besar dan memberi tanda visual", style: "visual" },
      { id: "4b", label: "Mengucapkannya berulang atau mendengarnya dijelaskan", style: "auditory" },
      { id: "4c", label: "Memakai istilah itu saat latihan soal atau praktik", style: "kinesthetic" },
    ],
  },
  {
    id: 5,
    context: "Di kelas, kamu diminta memahami grafik hasil sebuah percobaan.",
    prompt: "Apa yang paling ingin kamu lakukan lebih dulu?",
    options: [
      { id: "5a", label: "Mengamati pola, bentuk, dan perbedaan pada grafik", style: "visual" },
      { id: "5b", label: "Mendengar teman menjelaskan arti data tersebut", style: "auditory" },
      { id: "5c", label: "Mengulang percobaan atau mengolah datanya sendiri", style: "kinesthetic" },
    ],
  },
  {
    id: 6,
    context: "Kamu sedang belajar bahasa asing untuk ujian lisan.",
    prompt: "Latihan seperti apa yang paling kamu pilih?",
    options: [
      { id: "6a", label: "Membaca dialog sambil melihat contoh ekspresi wajah", style: "visual" },
      { id: "6b", label: "Mendengarkan pelafalan lalu berlatih berbicara", style: "auditory" },
      { id: "6c", label: "Memainkan role-play percakapan bersama teman", style: "kinesthetic" },
    ],
  },
  {
    id: 7,
    context: "Kamu punya waktu 20 menit untuk mengulang pelajaran sebelum kelas.",
    prompt: "Kegiatan mana yang paling mungkin kamu pilih?",
    options: [
      { id: "7a", label: "Melihat lagi catatan, bagan, atau rangkuman bergambar", style: "visual" },
      { id: "7b", label: "Mendengarkan rekaman atau diskusi singkat dengan teman", style: "auditory" },
      { id: "7c", label: "Mengerjakan beberapa soal latihan dengan cepat", style: "kinesthetic" },
    ],
  },
  {
    id: 8,
    context: "Topik pelajaran terasa abstrak dan sulit dibayangkan.",
    prompt: "Apa yang biasanya membuatnya jadi lebih mudah dipahami?",
    options: [
      { id: "8a", label: "Melihat sketsa, contoh gambar, atau video singkat", style: "visual" },
      { id: "8b", label: "Mendiskusikannya dan mendengar analogi dari orang lain", style: "auditory" },
      { id: "8c", label: "Mencoba simulasi, eksperimen, atau contoh langsung", style: "kinesthetic" },
    ],
  },
];
