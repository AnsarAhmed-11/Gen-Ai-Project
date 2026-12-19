import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useInterview } from "../hooks/useInterview.js";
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
const QuestionCard = ({ item, index }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-indigo-200 hover:shadow-md">
      <div
        className="flex w-full cursor-pointer items-center gap-4 p-5 text-left sm:p-6"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-700">
          Q{index + 1}
        </span>
        <p className="flex-1 text-base font-semibold leading-7 text-slate-800 sm:text-lg">
          {item.question}
        </p>
        <span
          className={`shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
        >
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
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </div>
      {open && (
        <div className="space-y-5 border-t border-slate-100 bg-slate-50/70 px-5 py-5 sm:px-6">
          <div className="space-y-2">
            <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800">
              Intention
            </span>
            <p>{item.intention}</p>
          </div>
          <div className="space-y-2">
            <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-800">
              Model Answer
            </span>
            <p>{item.answer}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const RoadMapDay = ({ day }) => (
  <div className="rounded-2xl border border-slate-200 bg-[#191849] p-5 shadow-sm sm:p-6">
    <div className="flex items-start gap-4">
      <span className="shrink-0 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-indigo-700">
        Day {day.day}
      </span>
      <h3 className="text-base font-semibold leading-6 text-[#f7f7f7]">
        {day.focus}
      </h3>
    </div>
    <ul className="mt-4 space-y-3 pl-1">
      {day.tasks.map((task, i) => (
        <li
          key={i}
          className="flex items-start gap-3 text-sm leading-6 text-white"
        >
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1696ff]" />
          {task}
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
      const result = getReportById(interviewId);
      console.log("result of getReport", result);
    }
  }, [interviewId]);

  if (loading) {
    return (
      <main className="grid min-h-[60 vh] h-screen place-items-center bg-[#1d152e] px-6">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-5 text-slate-600 shadow-sm">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
          <h1 className="font-medium">Loading your interview plan...</h1>
        </div>
      </main>
    );
  }
  if (!report) {
    return (
      <main className="h-screen w-screen bg-[#290415] flex justify-center items-center text-white">
        <h1 className="text-5xl font-serif font-extrabold">No Content Found</h1>
      </main>
    );
  }

  const technicalQuestions = report.technicalQuestions ?? [];
  const behavioralQuestions =
    report.behavioralQuestions ?? report.behaviouralQuestions ?? [];
  const preparationPlan = report.preparationPlan ?? [];
  const skillGaps = report.skillGaps ?? [];

  const scoreColor =
    report.matchScore >= 80
      ? "score--high"
      : report.matchScore >= 60
        ? "score--mid"
        : "score--low";

  return (
    <div className="min-h-screen bg-blue-950 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-[220px_minmax(0,1fr)_280px]">
        {/* ── Left Nav ── */}
        <nav className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-[#02013b] text-white p-4 shadow-sm lg:sticky lg:top-6 lg:h-fit">
          <div className="space-y-2">
            <p className="px-3 pb-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Sections
            </p>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${activeNav === item.id ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}
                onClick={() => setActiveNav(item.id)}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/70">
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              getResumePdf(interviewId);
            }}
            className="inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <svg
              height={"0.8rem"}
              style={{ marginRight: "0.8rem" }}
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
        <main className="min-w-0 rounded-2xl border border-slate-200 bg-[#02013b] p-5 shadow-sm sm:p-7 lg:p-8">
          {activeNav === "technical" && (
            <section>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Technical Questions
                </h2>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                  {technicalQuestions.length} questions
                </span>
              </div>
              <div className="space-y-4">
                {technicalQuestions.map((q, i) => (
                  <QuestionCard key={i} item={q} index={i} />
                ))}
              </div>
            </section>
          )}

          {activeNav === "behavioral" && (
            <section>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  Behavioral Questions
                </h2>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                  {behavioralQuestions.length} questions
                </span>
              </div>
              <div className="space-y-4">
                {behavioralQuestions.map((q, i) => (
                  <QuestionCard key={i} item={q} index={i} />
                ))}
              </div>
            </section>
          )}

          {activeNav === "roadmap" && (
            <section>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
                <h2 className="text-2xl font-bold tracking-tight text-[#e6d4dd]">
                  Preparation Road Map
                </h2>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                  {preparationPlan.length}-day plan
                </span>
              </div>
              <div className="space-y-4">
                {preparationPlan.map((day) => (
                  <RoadMapDay key={day.day} day={day} />
                ))}
              </div>
            </section>
          )}
        </main>

        {/* ── Right Sidebar ── */}
        <aside className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-[#4b2e83] p-5 shadow-sm lg:sticky lg:top-6 lg:h-fit">
          {/* Match Score */}
          <div className="match-score">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Match Score
            </p>
            <div
              className={`mx-auto mt-4 flex h-28 w-28 flex-col items-center justify-center rounded-full border-8 ${report.matchScore >= 80 ? "border-emerald-200 text-emerald-700" : report.matchScore >= 60 ? "border-amber-200 text-amber-700" : "border-rose-200 text-rose-700"}`}
            >
              <span className="text-3xl font-bold leading-none">
                {report.matchScore}
              </span>
              <span className="mt-1 text-xs font-semibold">%</span>
            </div>
            <p className="mt-3 text-center text-sm text-slate-500">
              Strong match for this role
            </p>
          </div>

          <div className="h-px bg-slate-100" />

          {/* Skill Gaps */}
          <div className="skill-gaps">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Skill Gaps
            </p>
            <div className="flex flex-wrap gap-2">
              {skillGaps.map((gap, i) => (
                <span
                  key={i}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${gap.severity === "high" ? "bg-rose-50 text-rose-700 ring-1 ring-rose-200" : gap.severity === "medium" ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200" : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"}`}
                >
                  {gap.skill}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Interview;
