
import Link from "next/link";

const benefits = [
  {
    number: "01",
    title: "Kenali preferensi belajar",
    description:
      "Cari tahu pendekatan belajar yang paling sering kamu sukai melalui pertanyaan sederhana.",
  },
  {
    number: "02",
    title: "Dapatkan tips yang relevan",
    description:
      "Temukan saran belajar berdasarkan hasil kuis yang bisa kamu coba dalam kegiatan sehari-hari.",
  },
  {
    number: "03",
    title: "Belajar lebih terarah",
    description:
      "Gunakan hasil kuis sebagai referensi untuk mengeksplorasi cara belajar yang lebih nyaman.",
  },
];

const steps = [
  {
    number: "01",
    title: "Jawab 8 pertanyaan",
    description:
      "Pilih jawaban yang paling menggambarkan kebiasaan dan preferensi belajarmu.",
  },
  {
    number: "02",
    title: "Lengkapi identitas",
    description:
      "Masukkan nama dan email sebelum melihat hasil kuis.",
  },
  {
    number: "03",
    title: "Lihat hasilmu",
    description:
      "Kenali kecenderungan gaya belajarmu dan dapatkan tips singkat.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      {/* Navbar */}
      <header className="border-b border-slate-100">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <Link href="/" className="text-2xl font-bold tracking-tight text-blue-950">
            belajar<span className="text-blue-600">pas.</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#manfaat" className="transition hover:text-blue-600">
              Manfaat
            </a>
            <a href="#cara-kerja" className="transition hover:text-blue-600">
              Cara Kerja
            </a>
          </div>

          <Link
            href="/quiz"
            className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Mulai Kuis
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28 lg:px-8">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              Temukan cara belajarmu
            </div>

            <h1 className="max-w-xl text-4xl leading-tight font-bold tracking-tight text-blue-950 sm:text-5xl lg:text-6xl">
              Kenali Gaya Belajarmu,{" "}
              <span className="text-blue-600">
                Temukan Potensimu.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-500">
              Setiap orang punya cara belajar yang berbeda.
              Kenali kecenderungan gaya belajarmu dan temukan
              tips sederhana untuk membuat proses belajar
              terasa lebih nyaman.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/quiz"
                className="rounded-full bg-blue-600 px-8 py-4 text-center text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Mulai Kuis Gratis
                <span className="ml-2">→</span>
              </Link>

              <a
                href="#cara-kerja"
                className="rounded-full border border-slate-200 px-8 py-4 text-center text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
              >
                Pelajari Lebih Lanjut
              </a>
            </div>

            <p className="mt-6 text-xs text-slate-400">
              8 pertanyaan singkat · Gratis · Tanpa login
            </p>
          </div>

          {/* Hero Illustration */}
          <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-blue-100 blur-3xl" />

            <div className="relative w-full rounded-3xl border border-slate-100 bg-white p-7 shadow-2xl shadow-blue-950/5 sm:p-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    BelajarPas Profile
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-blue-950">
                    Kenali dirimu
                  </h2>
                </div>
                <div className="rounded-2xl bg-blue-50 p-3 text-2xl">
                  ✦
                </div>
              </div>

              <div className="mt-9 space-y-4">
                <div className="flex items-center gap-4 rounded-2xl bg-blue-50 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                    👁️
                  </div>
                  <div>
                    <h3 className="font-semibold text-blue-950">
                      Visual
                    </h3>
                    <p className="text-sm text-slate-500">
                      Belajar melalui gambar dan visual
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-200 text-2xl">
                    🎧
                  </div>
                  <div>
                    <h3 className="font-semibold text-blue-950">
                      Auditori
                    </h3>
                    <p className="text-sm text-slate-500">
                      Belajar melalui suara dan diskusi
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-200 text-2xl">
                    ✋
                  </div>
                  <div>
                    <h3 className="font-semibold text-blue-950">
                      Kinestetik
                    </h3>
                    <p className="text-sm text-slate-500">
                      Belajar melalui praktik langsung
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 rounded-xl bg-blue-600 p-4 text-center text-sm font-medium text-white">
                Temukan kecenderunganmu sendiri
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
            Kenapa BelajarPas?
          </p>

          <h2 className="mt-5 text-3xl leading-snug font-bold tracking-tight text-blue-950 sm:text-4xl">
            Sudah belajar lama, tapi masih sulit memahami materi?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-500">
            Terkadang, kita hanya perlu mencoba pendekatan
            yang berbeda. BelajarPas membantu kamu mengenali
            preferensi belajar melalui kuis singkat yang
            sederhana dan mudah diikuti.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="manfaat" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
              Manfaat
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
              Mulai pahami cara belajarmu sendiri.
            </h2>
            <p className="mt-5 leading-8 text-slate-500">
              Hasil kuis menjadi langkah awal untuk
              mengeksplorasi pendekatan belajar yang
              mungkin lebih sesuai dengan preferensimu.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {benefits.map((benefit) => (
              <div
                key={benefit.number}
                className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/5"
              >
                <p className="text-sm font-bold text-blue-600">
                  {benefit.number}
                </p>
                <h3 className="mt-7 text-xl font-bold text-blue-950">
                  {benefit.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="cara-kerja" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
              Cara Kerja
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
              Tiga langkah sederhana.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold text-white shadow-lg shadow-blue-600/20">
                  {step.number}
                </div>
                <h3 className="mt-6 text-xl font-bold text-blue-950">
                  {step.title}
                </h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-950 px-7 py-16 text-center sm:px-16">
          <p className="text-sm font-semibold tracking-widest text-blue-300 uppercase">
            Saatnya mengenali dirimu
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Siap menemukan cara belajar yang lebih cocok?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-200">
            Luangkan beberapa menit untuk menjawab 8
            pertanyaan dan temukan kecenderungan gaya
            belajarmu.
          </p>

          <Link
            href="/quiz"
            className="mt-9 inline-flex rounded-full bg-white px-8 py-4 text-sm font-bold text-blue-950 transition hover:bg-blue-50"
          >
            Coba Kuis Sekarang →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-sm text-slate-400 sm:flex-row lg:px-8">
          <p>
            <span className="font-bold text-blue-950">
              belajarpas.
            </span>{" "}
            © 2026
          </p>
          <p>Kenali preferensimu, eksplorasi cara belajarmu.</p>
        </div>
      </footer>
    </main>
  );
}
