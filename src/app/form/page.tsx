"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FormPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const answers = sessionStorage.getItem("belajarpas_answers");

        if (!answers) {
            router.replace("/quiz");
            return;
        }

        if (!name.trim() || !email.trim()) {
            setError("Nama dan email wajib diisi.");
            return;
        }

        // Validasi format email sederhana.
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            setError("Masukkan alamat email dengan format yang benar.");
            return;
        }

        // Simpan identitas dummy di sessionStorage.
        sessionStorage.setItem(
            "belajarpas_user",
            JSON.stringify({
                name: name.trim(),
                email: email.trim(),
            })
        );

        router.push("/result");
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
            <div className="w-full max-w-lg">
                <header className="mb-10 text-center">
                    <button onClick={() => router.push("/")} className="text-2xl font-bold tracking-tight text-blue-950">
                        belajar<span className="text-blue-600">pas.</span>
                    </button>

                    <div className="mt-8 inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-600">
                        SATU LANGKAH LAGI
                    </div>

                    <h1 className="mt-5 text-3xl font-bold tracking-tight text-blue-950">
                        Siapa namamu?
                    </h1>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                        Lengkapi informasi berikut untuk melihat hasil
                        kuis gaya belajarmu.
                    </p>
                </header>

                <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                    <div className="space-y-6">
                        <div>
                            <label htmlFor="name" className="mb-2 block text-sm font-semibold text-blue-950">
                                Nama lengkap
                            </label>

                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(event) => {
                                    setName(event.target.value);
                                    setError("");
                                }}
                                placeholder="Masukkan namamu"
                                required
                                className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-blue-950">
                                Alamat email
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(event) => {
                                    setEmail(event.target.value);
                                    setError("");
                                }}
                                placeholder="nama@email.com"
                                required
                                className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="mt-8 w-full rounded-full bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        Lihat Hasil Kuis →
                    </button>

                    <p className="mt-5 text-center text-xs leading-6 text-slate-400">
                        Data hanya digunakan untuk simulasi kuis ini
                        dan tidak dikirim ke server.
                    </p>
                </form>

                <button
                    onClick={() => router.push("/quiz")}
                    className="mt-6 block w-full text-center text-sm font-medium text-slate-500 transition hover:text-blue-600"
                >
                    ← Kembali ke kuis
                </button>
            </div>
        </main>
    );
}