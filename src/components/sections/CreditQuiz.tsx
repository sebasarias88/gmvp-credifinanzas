"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { quiz, quizResults } from "@/content/site";
import { cn } from "@/lib/cn";
import { whatsappLink } from "@/lib/whatsapp";

type Key = keyof typeof quizResults;

const slide = {
  initial: { opacity: 0, x: 28 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -28 },
  transition: { duration: 0.22, ease: "easeOut" },
} as const;

/** Three-question self-diagnosis that recommends a service and opens WhatsApp with the answers. */
export function CreditQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const done = step >= quiz.length;

  const scores: Record<Key, number> = { asesoria: 0, negociacion: 0, cartera: 0 };
  answers.forEach((answer, i) => {
    const score = quiz[i].options[answer].score as Partial<Record<Key, number>>;
    (Object.keys(score) as Key[]).forEach((k) => (scores[k] += score[k] ?? 0));
  });
  const best = (Object.keys(scores) as Key[]).reduce((a, b) => (scores[b] > scores[a] ? b : a), "asesoria");
  const result = quizResults[best];

  const choose = (i: number) => {
    setAnswers([...answers.slice(0, step), i]);
    setStep(step + 1);
  };

  const summary = answers.map((a, i) => `• ${quiz[i].q} ${quiz[i].options[a].label}`).join("\n");
  const message = `Hola, hice el diagnóstico en la web.\n${summary}\nRecomendación: ${result.title}.`;

  return (
    <div id="diagnostico" className="bg-brand overflow-hidden rounded-[20px] p-5 text-white sm:p-8 lg:p-10">
      <div className="flex items-center justify-between gap-4 font-semibold">
        <p>Diagnóstico en 30 segundos</p>
        <p className="flex shrink-0 items-center gap-4 tabular-nums">
          {step > 0 && !done && (
            <button type="button" onClick={() => setStep(step - 1)} className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Volver
            </button>
          )}
          <span>{Math.min(step + 1, quiz.length)} de {quiz.length}</span>
        </p>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/25">
        <div className="h-full origin-left rounded-full bg-white transition-transform duration-500 ease-out" style={{ transform: `scaleX(${Math.min(step + 1, quiz.length) / quiz.length})` }} />
      </div>

      <div className="mt-7 min-h-[370px] sm:min-h-[210px] lg:min-h-[156px]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {!done ? (
            <m.div key={step} {...slide}>
              <h2 className="title-md md:text-[2.3rem]">{quiz[step].q}</h2>
              <div className={cn("mt-5 grid gap-2.5 sm:grid-cols-2", quiz[step].options.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
                {quiz[step].options.map((option, i) => {
                  const picked = answers[step] === i;
                  return (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => choose(i)}
                      className="group flex min-h-[60px] items-center gap-3.5 rounded-xl bg-white p-4 text-left font-bold leading-tight text-ink transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-white lg:min-h-[88px]"
                    >
                      <span aria-hidden className={cn("h-[22px] w-[22px] shrink-0 rounded-full border-red transition-[border-width] duration-150", picked ? "border-[7px]" : "border-2 group-hover:border-[7px]")} />
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </m.div>
          ) : (
            <m.div key="result" {...slide} className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-14">
              <div>
                <h2 className="title-md md:text-[2.3rem]">{result.title}</h2>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed">{result.text}</p>
              </div>
              <div className="flex flex-col gap-2.5">
                <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                  Enviar mi diagnóstico por WhatsApp <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setStep(0);
                    setAnswers([]);
                  }}
                  className="btn border-[1.5px] border-white hover:bg-white/15"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden /> Repetir
                </button>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
