import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import { useInterview } from "../hooks/useInterview.js";
import NotFound from "../../auth/components/NotFound.jsx";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const NAV_ITEMS = [
  {
    id: "technical",
    label: "Technical Questions",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: "behavioral",
    label: "Behavioral Questions",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: "roadmap",
    label: "Road Map",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="3 11 22 2 13 21 11 13 3 11" />
      </svg>
    ),
  },
];

// ── Sub-components ────────────────────────────────────────────────────────────
const QuestionAccordion = ({ questions, idPrefix }) => {
  const [copiedKey, setCopiedKey] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async (text, key) => {
    if (!navigator?.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable or denied
    }
  };

  if (questions.length === 0) {
    return (
      <p className="rounded-2xl border border-white/15 bg-white/5 px-4 py-8 text-center text-sm text-slate-300">
        No questions available yet.
      </p>
    );
  }

  return (
    <Accordion
      type="single"
      collapsible
      className="flex w-full min-w-0 flex-col gap-3 sm:gap-4 border-none [&>div:last-child]:border-b-0"
    >
      {questions.map((q, i) => {
        const itemKey = `${idPrefix}-${i}`;
        const isCopied = copiedKey === itemKey;

        return (
          <AccordionItem
            key={itemKey}
            value={itemKey}
            className="w-full min-w-0 overflow-hidden rounded-2xl border border-white/12 bg-[#2d1c52] shadow-sm transition-[border-color,background-color,box-shadow] duration-200 hover:border-indigo-400/50 hover:bg-[#352160] has-[[aria-expanded=true]]:border-indigo-400/65 has-[[aria-expanded=true]]:bg-[#352160] has-[[aria-expanded=true]]:shadow-lg has-[[aria-expanded=true]]:shadow-black/25 last:border-b"
          >
            <AccordionTrigger className="flex w-full min-w-0 cursor-pointer items-start justify-between gap-3 rounded-none px-3.5 py-3.5 text-left text-sm font-semibold leading-6 text-[#ece7e1] transition-colors duration-200 hover:bg-white/[0.03] hover:no-underline focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-inset sm:items-center sm:gap-4 sm:px-5 sm:py-4 sm:text-base sm:leading-7 xl:px-6 xl:py-5 [&>svg]:ml-auto [&>svg]:mt-1.5 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:origin-center [&>svg]:translate-y-0 [&>svg]:text-indigo-200 [&>svg]:transition-transform [&>svg]:duration-200 sm:[&>svg]:mt-0">
              <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:items-center sm:gap-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-xs font-bold text-indigo-200 ring-1 ring-inset ring-indigo-400/35 sm:h-9 sm:w-9 sm:text-sm">
                  Q{i + 1}
                </span>
                <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">
                  {q.question}
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="overflow-hidden p-0 pb-0 pt-0">
              <div className="flex w-full min-w-0 flex-col gap-3.5 border-t border-white/20 bg-[#140e33] px-3.5 py-4 sm:gap-4 sm:px-5 sm:py-5 xl:px-6">
                {/* Intention */}
                <div className="w-full min-w-0 rounded-xl border border-amber-400/20 border-l-2 border-l-amber-400/80 bg-amber-500/[0.08] p-3.5 sm:p-4">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300 ring-1 ring-inset ring-amber-400/30">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 16v-4" />
                        <path d="M12 8h.01" />
                      </svg>
                      Intention
                    </span>
                    <span className="text-xs text-amber-200/70">
                      What the interviewer evaluates
                    </span>
                  </div>
                  <p className="break-words text-sm leading-6 text-slate-200 [overflow-wrap:anywhere] sm:text-[15px] sm:leading-7">
                    {q.intention}
                  </p>
                </div>

                {/* Model Answer */}
                <div className="w-full min-w-0 rounded-xl border border-emerald-400/20 border-l-2 border-l-emerald-400/80 bg-emerald-500/[0.08] p-3.5 sm:p-4">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300 ring-1 ring-inset ring-emerald-400/30">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      Model Answer
                    </span>
                    {q.answer && (
                      <button
                        type="button"
                        onClick={() => handleCopy(q.answer, itemKey)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                      >
                        {isCopied ? (
                          <>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                            Copied
                          </>
                        ) : (
                          <>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <rect
                                width="14"
                                height="14"
                                x="8"
                                y="8"
                                rx="2"
                                ry="2"
                              />
                              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                            </svg>
                            Copy
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  <p className="whitespace-pre-line break-words text-sm leading-6 text-slate-100 [overflow-wrap:anywhere] sm:text-[15px] sm:leading-7">
                    {q.answer}
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};

const RoadMapDay = ({ day }) => (
  <div className="w-full min-w-0 rounded-2xl border border-white/15 bg-[#191849] p-4 shadow-sm sm:p-5 xl:p-6">
    <div className="flex flex-wrap items-start gap-2.5 sm:flex-nowrap sm:gap-4">
      <span className="shrink-0 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-indigo-700">
        Day {day.day}
      </span>
      <h3 className="min-w-0 flex-1 break-words text-base font-semibold leading-6 text-[#f7f7f7] [overflow-wrap:anywhere]">
        {day.focus}
      </h3>
    </div>
    <ul className="mt-4 space-y-3 pl-0.5 sm:pl-1">
      {day.tasks.map((task, i) => (
        <li
          key={i}
          className="flex items-start gap-2.5 text-sm leading-6 text-slate-100 sm:gap-3"
        >
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1696ff]" />
          <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">
            {task}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

// ── Main Component ────────────────────────────────────────────────────────────
const Interview = () => {
  const [activeNav, setActiveNav] = useState("technical");
  const { report, getReportById, loading, getResumePdf } = useInterview();
  const { interviewId } = useParams();

  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    }
  }, [interviewId]);

  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#1d152e] px-4 sm:px-6">
        <div className="flex max-w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-700 shadow-sm sm:px-6 sm:py-5 sm:text-base">
          <span className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
          <h1 className="font-medium">Loading your interview plan...</h1>
        </div>
      </main>
    );
  }
  if (!report) {
    return <NotFound />;
  }

  const technicalQuestions = report.technicalQuestions ?? [];
  const behavioralQuestions =
    report.behavioralQuestions ?? report.behaviouralQuestions ?? [];
  const preparationPlan = report.preparationPlan ?? [];
  const skillGaps = report.skillGaps ?? [];

  const matchLabel =
    report.matchScore >= 80
      ? "Strong match for this role"
      : report.matchScore >= 60
        ? "Good match for this role"
        : "Needs more preparation";

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-blue-950 px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-[210px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_280px]">
        {/* ── Left Nav ── */}
        <nav className="flex min-w-0 flex-col gap-4 rounded-2xl border border-white/15 bg-[#02013b] p-3.5 text-white shadow-sm sm:gap-5 sm:p-4 lg:sticky lg:top-6 lg:h-fit lg:gap-6">
          <div className="space-y-2">
            <p className="px-2 pb-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-300 lg:px-3">
              Sections
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`flex w-full min-w-0 cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition sm:flex-col sm:justify-center sm:gap-2 sm:px-2 sm:py-3 sm:text-center md:flex-row md:justify-start md:gap-2.5 md:px-3 md:text-left lg:flex-row lg:justify-start lg:gap-3 lg:text-left ${
                    activeNav === item.id
                      ? "bg-indigo-50 text-indigo-700 shadow-sm"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                  onClick={() => setActiveNav(item.id)}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      activeNav === item.id
                        ? "bg-indigo-100 text-indigo-700"
                        : "bg-white/10 text-slate-200"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="min-w-0 leading-tight">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              getResumePdf(interviewId);
            }}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#02013b] sm:w-auto sm:self-end lg:w-full"
          >
            <svg
              className="h-4 w-4 shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z"></path>
            </svg>
            Download Resume
          </button>
        </nav>

        {/* ── Center Content ── */}
        <main className="min-w-0 rounded-2xl border border-white/15 bg-[#02013b] p-3.5 shadow-sm sm:p-5 lg:p-6 xl:p-8">
          {activeNav === "technical" && (
            <section className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4 sm:mb-6 sm:gap-3 sm:pb-5">
                <h2 className="min-w-0 break-words text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Technical Questions
                </h2>
                <span className="shrink-0 rounded-full border border-indigo-400/30 bg-indigo-500/20 px-3 py-1 text-xs font-medium text-indigo-100 sm:text-sm">
                  {technicalQuestions.length} questions
                </span>
              </div>
              <QuestionAccordion
                questions={technicalQuestions}
                idPrefix="technical"
              />
            </section>
          )}

          {activeNav === "behavioral" && (
            <section className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4 sm:mb-6 sm:gap-3 sm:pb-5">
                <h2 className="min-w-0 break-words text-xl font-bold tracking-tight text-[#d1e2a9] sm:text-2xl">
                  Behavioral Questions
                </h2>
                <span className="shrink-0 rounded-full border border-indigo-400/30 bg-indigo-500/20 px-3 py-1 text-xs font-medium text-indigo-100 sm:text-sm">
                  {behavioralQuestions.length} questions
                </span>
              </div>
              <QuestionAccordion
                questions={behavioralQuestions}
                idPrefix="behavioral"
              />
            </section>
          )}

          {activeNav === "roadmap" && (
            <section className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4 sm:mb-6 sm:gap-3 sm:pb-5">
                <h2 className="min-w-0 break-words text-xl font-bold tracking-tight text-[#e6d4dd] sm:text-2xl">
                  Preparation Road Map
                </h2>
                <span className="shrink-0 rounded-full border border-indigo-400/30 bg-indigo-500/20 px-3 py-1 text-xs font-medium text-indigo-100 sm:text-sm">
                  {preparationPlan.length}-day plan
                </span>
              </div>
              <div className="space-y-3 sm:space-y-4">
                {preparationPlan.map((day) => (
                  <RoadMapDay key={day.day} day={day} />
                ))}
              </div>
            </section>
          )}
        </main>

        {/* ── Right Sidebar ── */}
        <aside className="flex min-w-0 flex-col gap-5 rounded-2xl border border-white/15 bg-[#4b2e83] p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5 lg:col-span-2 xl:col-span-1 xl:sticky xl:top-6 xl:h-fit xl:flex-col xl:items-stretch">
          {/* Match Score */}
          <div className="match-score shrink-0 text-center xl:w-full">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-200">
              Match Score
            </p>
            <div
              className={`mx-auto mt-4 flex h-24 w-24 flex-col items-center justify-center rounded-full border-8 bg-black/15 sm:h-28 sm:w-28 ${
                report.matchScore >= 80
                  ? "border-emerald-400/80 text-emerald-200"
                  : report.matchScore >= 60
                    ? "border-amber-400/80 text-amber-200"
                    : "border-rose-400/80 text-rose-200"
              }`}
            >
              <span className="text-2xl font-bold leading-none sm:text-3xl">
                {report.matchScore}
              </span>
              <span className="mt-1 text-xs font-semibold">%</span>
            </div>
            <p className="mt-3 text-center text-sm text-slate-200/85">
              {matchLabel}
            </p>
          </div>

          <div className="h-px bg-white/15 sm:hidden xl:block" />

          {/* Skill Gaps */}
          <div className="skill-gaps min-w-0 sm:flex-1 sm:border-l sm:border-white/15 sm:pl-6 xl:border-l-0 xl:pl-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-200">
              Skill Gaps
            </p>
            <div className="flex flex-wrap gap-2">
              {skillGaps.length === 0 ? (
                <p className="text-sm text-slate-200/80">
                  No major skill gaps identified.
                </p>
              ) : (
                skillGaps.map((gap, i) => (
                  <span
                    key={i}
                    className={`max-w-full break-words rounded-full px-3 py-1.5 text-xs font-semibold [overflow-wrap:anywhere] ${
                      gap.severity === "high"
                        ? "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
                        : gap.severity === "medium"
                          ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                          : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
                    }`}
                  >
                    {gap.skill}
                  </span>
                ))
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Interview;
