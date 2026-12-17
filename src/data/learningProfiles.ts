import type { LearningStyle } from "../types/quiz";

export interface LearningProfile {
  label: string;
  tone: "purple" | "blue" | "lime";
  headline: string;
  description: string;
  habits: string[];
  recommendations: string[];
  tip: string;
  challenge: string[];
}

export const learningProfiles: Record<LearningStyle, LearningProfile> = {
  visual: {
    label: "Visual",
    tone: "purple",
    headline: "Kamu suka memahami sesuatu lewat gambaran.",
    description:
      "Kamu cenderung lebih terbantu ketika informasi disajikan dalam bentuk yang bisa dilihat. Kamu senang memperhatikan pola, warna, bentuk, diagram, atau susunan informasi agar materi lebih mudah dipahami.",
    habits: [
      "Lebih mudah memahami materi melalui gambar dan diagram.",
      "Suka membuat catatan berwarna atau peta konsep.",
      "Terbantu dengan video pembelajaran visual.",
      "Senang melihat hubungan antara satu materi dengan lainnya.",
    ],
    recommendations: [
      "Ubah catatan panjang menjadi mind map.",
      "Gunakan warna berbeda untuk konsep penting.",
      "Buat diagram atau timeline.",
      "Gunakan ilustrasi untuk membantu memahami materi.",
    ],
    tip: "Jangan hanya mempercantik catatan. Pastikan kamu juga bisa menjelaskan kembali isinya.",
    challenge: [
      "Memahami konsep",
      "Membuat diagram",
      "Menjelaskan kembali diagram",
    ],
  },
  auditory: {
    label: "Auditori",
    tone: "blue",
    headline: "Kamu suka memahami sesuatu lewat percakapan.",
    description:
      "Kamu cenderung lebih terbantu ketika informasi disampaikan melalui suara dan interaksi. Mendengarkan penjelasan, berdiskusi, atau mencoba menceritakan kembali materi bisa membantumu memahami suatu topik.",
    habits: [
      "Lebih mudah memahami penjelasan guru.",
      "Suka berdiskusi atau bertanya kepada teman.",
      "Senang menjelaskan kembali materi.",
      "Terbantu dengan rekaman suara dan penjelasan lisan.",
    ],
    recommendations: [
      "Jelaskan materi seolah-olah sedang mengajar teman.",
      "Bentuk kelompok diskusi kecil.",
      "Dengarkan materi lalu tuliskan inti pembahasannya.",
      "Biasakan bertanya ketika belum memahami materi.",
    ],
    tip: "Mendengarkan saja belum cukup. Uji pemahamanmu dengan menjelaskan kembali tanpa melihat catatan.",
    challenge: [
      "Mendengarkan materi",
      "Menjelaskan dengan suara sendiri",
      "Membuat ringkasan",
    ],
  },
  kinesthetic: {
    label: "Kinestetik",
    tone: "lime",
    headline: "Kamu suka belajar dengan terlibat langsung.",
    description:
      "Kamu cenderung lebih terbantu ketika tidak hanya membaca atau mendengarkan, tetapi juga ikut melakukan sesuatu. Mencoba, mempraktikkan, bereksperimen, dan menyelesaikan tantangan bisa membuat materi terasa lebih nyata dan mudah dipahami.",
    habits: [
      "Lebih tertarik mengerjakan latihan daripada hanya membaca teori.",
      "Senang mencoba langsung contoh yang diberikan guru.",
      "Lebih mudah memahami materi melalui eksperimen atau simulasi.",
      "Suka membuat sesuatu, memecahkan masalah, atau mempraktikkan langkah demi langkah.",
    ],
    recommendations: [
      "Setelah membaca teori, langsung kerjakan soal latihan.",
      "Gunakan flashcard atau kartu pertanyaan.",
      "Coba eksperimen atau simulasi sederhana.",
      "Buat proyek kecil untuk menerapkan konsep.",
    ],
    tip: "Jangan berhenti pada praktik. Luangkan waktu untuk memahami alasan di balik setiap langkah yang kamu lakukan.",
    challenge: [
      "Membaca konsep",
      "Mengerjakan latihan atau praktik",
      "Mengevaluasi hasil",
    ],
  },
};

export const learningStyles = [
  "visual",
  "auditory",
  "kinesthetic",
] as const satisfies readonly LearningStyle[];
