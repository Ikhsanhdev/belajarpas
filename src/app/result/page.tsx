"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    calculateResult,
    questions,
    styleDetails,
    type LearningStyle,
} from "@/lib/quiz";

type ResultData = {
    name: string;
    style: LearningStyle;
    scores: Record<LearningStyle, number>;
};

function isLearningStyle(value: unknown): value is LearningStyle {
    return (
        value === "visual" ||
        value === "auditory" ||
        value === "kinesthetic"
    );
}

export default function ResultPage() {
    const router = useRouter();
    const [resultData, setResultData] = useState<ResultData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const rawAnswers = sessionStorage.getItem("belajarpas_answers");
        const rawUser = sessionStorage.getItem("belajarpas_user");

        if (!rawAnswers || !rawUser) {
            router.replace("/quiz");
            return;
        }

        try {
            const parsedAnswers: unknown = JSON.parse(rawAnswers);
            const parsedUser: unknown = JSON.parse(rawUser);

            if (
                !Array.isArray(parsedAnswers) ||
                parsedAnswers.length !== questions.length ||
                !parsedAnswers.every(isLearningStyle)
            ) {
                router.replace("/quiz");
                return;
            }

            if (
                typeof parsedUser !== "object" ||
                parsedUser === null ||
                !("name" in parsedUser) ||
                typeof parsedUser.name !== "string" ||
                !parsedUser.name.trim()
            ) {
                router.replace("/quiz");
                return;
            }

            const result = calculateResult(parsedAnswers);

            setResultData({
                name: parsedUser.name,
                style: result.style,
                scores: result.scores,
            });

            setIsLoading(false);
        } catch {
            router.replace("/quiz");
        }
    }, [router]);

    function handleRetake() {
        sessionStorage.removeItem("belajarpas_answers");
        sessionStorage.removeItem("belajarpas_user");
        window.location.href = "/quiz";
    }

    if (isLoading || !resultData) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-50">
                <p className="text-sm text-slate-500">Memuat hasil kuis...</p>
            </main>
        );
    }

    const detail = styleDetails[resultData.style];
    const scoreItems = [
        { label: "Visual", key: "visual" as const },
        { label: "Auditori", key: "auditory" as const },
        { label: "Kinestetik", key: "kinesthetic" as const },
    ];

    return (
        <main className="min-h-screen bg-slate-50 px-5 py-12">
            <div className="mx-auto max-w-3xl">
                <header className="mb-10 text-center">
                    <button onClick={() => router.push("/")} className="text-2xl font-bold tracking-tight text-blue-950">
                        belajar<span className="text-blue-600">pas.</span>
                    </button>
                </header>

                <section className="rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm sm:p-12">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
                        ✨
                    </div>

                    <p className="mt-6 text-sm font-semibold text-blue-600">
                        HASIL KUIS GAYA BELAJARMU
                    </p>

                    <h1 className="mt-3 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
                        Hai, {resultData.name}!
                    </h1>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                        Berdasarkan jawabanmu, kecenderungan gaya belajar yang paling
                        dominan adalah:
                    </p>

                    <h2 className="mt-5 text-4xl font-bold text-blue-600">
                        {detail.title}
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600">
                        {detail.description}
                    </p>
                </section>

                <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                    <h2 className="text-xl font-bold text-blue-950">
                        Rincian Skor
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        Berikut perbandingan jawabanmu untuk setiap kategori.
                    </p>

                    <div className="mt-7 space-y-6">
                        {scoreItems.map((item) => {
                            const score = resultData.scores[item.key];

                            return (
                                <div key={item.key}>
                                    <div className="mb-2 flex items-center justify-between text-sm">
                                        <span className="font-semibold text-blue-950">
                                            {item.label}
                                        </span>
                                        <span className="text-slate-500">
                                            {score} dari 8
                                        </span>
                                    </div>

                                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                                        <div
                                            className="h-full rounded-full bg-blue-600 transition-all"
                                            style={{ width: `${(score / 8) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                    <h2 className="text-xl font-bold text-blue-950">
                        Tips Belajar untukmu
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-slate-500">
                        Beberapa cara yang bisa kamu coba untuk membuat proses belajar
                        terasa lebih nyaman.
                    </p>

                    <ul className="mt-6 space-y-4">
                        {detail.tips.map((tip, index) => (
                            <li key={index} className="flex gap-3 text-sm leading-7 text-slate-600">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600">
                                    {index + 1}
                                </span>
                                <span>{tip}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                <p className="mt-6 text-center text-xs leading-6 text-slate-400">
                    Hasil kuis ini merupakan gambaran preferensi belajar berdasarkan
                    jawabanmu, bukan diagnosis atau penilaian mutlak terhadap kemampuan
                    belajar.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                        onClick={handleRetake}
                        className="rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        Ulangi Kuis
                    </button>

                    <button
                        onClick={() => router.push("/")}
                        className="rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-blue-950 transition hover:bg-slate-100"
                    >
                        Kembali ke Beranda
                    </button>
                </div>
            </div>
        </main>
    );
}