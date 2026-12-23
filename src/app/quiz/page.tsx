"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { questions, type LearningStyle } from "@/lib/quiz";

const optionIcons = ["◈", "♫", "✋"];

export default function QuizPage() {
    const router = useRouter();

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState<(LearningStyle | null)[]>(Array(questions.length).fill(null));

    const question = questions[currentQuestion];
    const selectedAnswer = answers[currentQuestion];

    const progress = ((currentQuestion + 1) / questions.length) * 100;

    function handleSelect(style: LearningStyle) {
        setAnswers((previous) => {
            const updated = [...previous];
            updated[currentQuestion] = style;
            return updated;
        });
    }

    function handlePrevious() {
        if (currentQuestion > 0) {
            setCurrentQuestion((previous) => previous - 1);
        }
    }

    function handleNext() {
        if (!selectedAnswer) return;

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion((previous) => previous + 1);
            return;
        }

        // Simpan jawaban sementara sebelum pindah halaman.
        sessionStorage.setItem(
            "belajarpas_answers", JSON.stringify(answers)
        );

        router.push("/form");
    }

    function resetQuiz() {
        setAnswers(Array(questions.length).fill(null));
        setCurrentQuestion(0);
        sessionStorage.removeItem("belajarpas_answers");
        sessionStorage.removeItem("belajarpas_user");
    }

    return (
        <main className="min-h-screen bg-slate-50 px-5 py-8">
            <div className="mx-auto max-w-3xl">
                {/* Header */}
                <header className="flex items-center justify-between">
                    <button onClick={() => router.push("/")} className="text-xl font-bold tracking-tight text-blue-950">
                        belajar<span className="text-blue-600">pas.</span>
                    </button>

                    <span className="text-sm font-medium text-slate-500">
                        Kuis Gaya Belajar
                    </span>
                </header>

                {/* Progress */}
                <section className="mt-12">
                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm font-semibold text-blue-950">
                            Pertanyaan {currentQuestion + 1} dari {questions.length}
                        </span>

                        <span className="text-sm font-medium text-blue-600">
                            {Math.round(progress)}%
                        </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                        <div className="h-full rounded-full bg-blue-600 transition-all duration-300" style={{ width: `${progress}%` }}/>
                    </div>
                </section>

                {/* Question */}
                <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                    <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-bold tracking-wide text-blue-600 uppercase">
                        Pilih satu jawaban
                    </span>

                    <h1 className="mt-6 text-2xl leading-snug font-bold text-blue-950 sm:text-3xl">
                        {question.question}
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                        Pilih jawaban yang paling menggambarkan dirimu.
                    </p>

                    {/* Options */}
                    <div className="mt-8 space-y-4">
                        {question.options.map((option, index) => {
                            const isSelected = selectedAnswer === option.style;

                            return (
                                <button
                                    key={option.style}
                                    type="button"
                                    onClick={() => handleSelect(option.style)}
                                    className={`flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition ${
                                        isSelected
                                        ? "border-blue-600 bg-blue-50 ring-2 ring-blue-600/10"
                                        : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
                                    }`}
                                >
                                    <span
                                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${
                                        isSelected
                                            ? "bg-blue-600 text-white"
                                            : "bg-slate-100 text-slate-600"
                                        }`}
                                    >
                                        {optionIcons[index]}
                                    </span>

                                    <span
                                        className={`flex-1 text-sm font-medium leading-6 ${
                                        isSelected ? "text-blue-950" : "text-slate-600"
                                        }`}
                                    >
                                        {option.label}
                                    </span>

                                    <span
                                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                        isSelected
                                            ? "border-blue-600 bg-blue-600"
                                            : "border-slate-300"
                                        }`}
                                    >
                                        {isSelected && (
                                        <span className="h-2 w-2 rounded-full bg-white" />
                                        )}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Navigation */}
                    <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-100 pt-7">
                        <button
                            type="button"
                            onClick={handlePrevious}
                            disabled={currentQuestion === 0}
                            className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-3 py-3 text-sm font-semibold transition ${
                                currentQuestion === 0
                                    ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
                                    : "border-slate-200 bg-white text-blue-950 hover:bg-slate-50"
                            }`}
                        >
                            ← Sebelumnya
                        </button>

                        <button
                            type="button"
                            onClick={handleNext}
                            disabled={!selectedAnswer}
                            className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-3 text-sm font-semibold transition ${
                                !selectedAnswer
                                    ? "cursor-not-allowed bg-slate-200 text-slate-400"
                                    : "bg-blue-600 text-white hover:bg-blue-700"
                            }`}
                        >
                            {currentQuestion === questions.length - 1
                                ? "Selesai"
                                : "Selanjutnya →"}
                        </button>
                    </div>
                </section>

                <p className="mt-6 text-center text-xs text-slate-400">
                    Jawablah sesuai preferensi dan kebiasaan belajarmu.
                </p>
            </div>
        </main>
    );
}