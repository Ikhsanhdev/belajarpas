export type LearningStyle = "visual" | "auditory" | "kinesthetic";

export type QuizOption = {
    label: string;
    style: LearningStyle;
};

export type QuizQuestion = {
    id: number;
    question: string;
    options: QuizOption[];
};

export const questions: QuizQuestion[] = [
    {
        id: 1,
        question: "Ketika mempelajari materi baru, kamu lebih suka...",
        options: [
            { label: "Melihat gambar, diagram, atau ilustrasi", style: "visual" },
            { label: "Mendengarkan penjelasan dari orang lain", style: "auditory" },
            { label: "Mencoba langsung melalui praktik", style: "kinesthetic" },
        ],
    },
    {
        id: 2,
        question: "Ketika mengingat suatu informasi, kamu biasanya...",
        options: [
            { label: "Mengingat bentuk tulisan atau gambarnya", style: "visual" },
            { label: "Mengingat suara atau penjelasannya", style: "auditory" },
            { label: "Mengingat pengalaman saat melakukannya", style: "kinesthetic" },
        ],
    },
    {
        id: 3,
        question: "Metode belajar yang paling menarik bagimu adalah...",
        options: [
            {
                label: "Membaca buku dengan ilustrasi dan catatan warna",
                style: "visual",
            },
            { label: "Berdiskusi atau mendengarkan podcast", style: "auditory" },
            { label: "Mengerjakan latihan atau eksperimen", style: "kinesthetic" },
        ],
    },
    {
        id: 4,
        question: "Saat mengikuti pembelajaran di kelas, kamu lebih nyaman...",
        options: [
            { label: "Melihat materi presentasi di layar", style: "visual" },
            { label: "Mendengarkan guru menjelaskan materi", style: "auditory" },
            {
                label: "Ikut melakukan aktivitas atau demonstrasi",
                style: "kinesthetic",
            },
        ],
    },
    {
        id: 5,
        question: "Ketika harus memahami suatu konsep yang sulit, kamu akan...",
        options: [
            { label: "Membuat mind map atau diagram", style: "visual" },
            { label: "Menjelaskannya kembali dengan suara", style: "auditory" },
            {
                label: "Mencoba contoh penerapannya secara langsung",
                style: "kinesthetic",
            },
        ],
    },
    {
        id: 6,
        question: "Saat belajar bersama teman, kamu lebih suka...",
        options: [
            { label: "Membuat rangkuman atau catatan visual", style: "visual" },
            { label: "Bertukar pikiran dan berdiskusi", style: "auditory" },
            { label: "Mengerjakan sesuatu bersama-sama", style: "kinesthetic" },
        ],
    },
    {
        id: 7,
        question:"Ketika mempelajari cara menggunakan aplikasi baru, kamu lebih suka...",
        options: [
            { label: "Melihat screenshot atau panduan bergambar", style: "visual" },
            { label: "Mendengarkan tutorial atau penjelasan", style: "auditory" },
            { label: "Langsung mencoba fitur-fiturnya", style: "kinesthetic" },
        ],
    },
    {
        id: 8,
        question:"Cara yang paling membantumu mengingat materi sebelum ujian adalah...",
        options: [
            { label: "Membaca ulang catatan dan melihat diagram", style: "visual" },
            {
                label: "Mendengarkan rekaman atau menjelaskan materi",
                style: "auditory",
            },
            { label: "Mengerjakan soal latihan dan simulasi", style: "kinesthetic" },
        ],
    },
];

export type QuizResult = {
    style: LearningStyle;
    scores: Record<LearningStyle, number>;
};

export function calculateResult(answers: LearningStyle[]): QuizResult {
    const scores: Record<LearningStyle, number> = {
        visual: 0,
        auditory: 0,
        kinesthetic: 0,
    };

    answers.forEach((answer) => {
        scores[answer]++;
    });

    const styles: LearningStyle[] = ["visual", "auditory", "kinesthetic"];
    const highestScore = Math.max(...Object.values(scores));

    // Jika seri, ambil kategori pertama berdasarkan urutan di atas.
    const style = styles.find((item) => scores[item] === highestScore) ?? "visual";

    return { style, scores };
}

export const styleDetails: Record<
    LearningStyle,
    { title: string; description: string; tips: string[] }
> = {
    visual: {
        title: "Visual",
        description: "Kamu cenderung menyukai informasi yang disajikan melalui gambar, diagram, warna, dan tampilan visual.",
        tips: [
            "Gunakan mind map untuk merangkum materi.",
            "Buat catatan dengan warna berbeda untuk setiap topik.",
            "Manfaatkan diagram atau ilustrasi untuk memahami konsep.",
        ],
    },
    auditory: {
        title: "Auditori",
        description: "Kamu cenderung menyukai proses belajar melalui suara, penjelasan, percakapan, dan diskusi.",
        tips: [
            "Coba jelaskan kembali materi dengan suaramu sendiri.",
            "Belajar melalui diskusi bersama teman.",
            "Gunakan rekaman suara untuk mengulang materi.",
        ],
    },
    kinesthetic: {
        title: "Kinestetik",
        description: "Kamu cenderung menyukai proses belajar melalui aktivitas, pengalaman, dan praktik secara langsung.",
        tips: [
            "Perbanyak latihan dan praktik langsung.",
            "Gunakan simulasi atau eksperimen sederhana.",
            "Bagi waktu belajar menjadi sesi pendek dengan jeda aktivitas.",
        ],
    },
};