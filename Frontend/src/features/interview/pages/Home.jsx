import { useRef, useState } from "react";
import { useInterview } from "../hooks/useInterview";
import { useAuth } from "../../auth/hooks/useAuth";
import toast from "react-hot-toast";
import {
  Sparkles,
  BriefcaseBusiness,
  FileText,
  UploadCloud,
  X,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  AlertCircle,
  Building2,
  Trash2,
  Zap,
  ShieldCheck,
  HelpCircle,
  BarChart3,
  Paperclip,
  LogOut,
} from "lucide-react";
import { generateInterviewReport } from "../services/interview.api";
import { useNavigate } from "react-router";
import {  logout } from "../../auth/services/auth.api";
const ROLE_PRESETS = {
  mern: {
    label: "MERN Stack Developer",
    role: "MERN Stack Developer",
    company: "ScaleGrid Labs",
    jd: `We are looking for a MERN Stack Developer with 3+ years of experience building production web applications using React, Node.js, Express.js, and MongoDB.

Responsibilities:
- Architect reusable React components and state management flows
- Design and maintain scalable REST and GraphQL APIs in Node.js
- Optimize MongoDB indexing, aggregation pipelines, and query performance
- Collaborate with product designers and backend engineers in agile sprints

Requirements:
- Strong proficiency in TypeScript/JavaScript (ES6+), React Hooks, and Tailwind CSS
- Experience with JWT authentication, Redis caching, and CI/CD pipelines`,
  },
  frontend: {
    label: "Senior Frontend Engineer",
    role: "Senior Frontend Engineer",
    company: "Northstar Cloud",
    jd: `We are seeking a Senior Frontend Engineer to lead the core design system and real-time analytics dashboard.

Responsibilities:
- Own frontend architecture, performance budgets, and accessibility (WCAG AA)
- Build complex data visualizations and keyboard-first workflows in React
- Mentor engineers through code reviews and technical design docs

Requirements:
- 5+ years with React, TypeScript, and modern CSS architecture
- Deep understanding of browser rendering, Core Web Vitals, and state machines`,
  },
  pm: {
    label: "Product Manager",
    role: "Technical Product Manager",
    company: "Veloce AI",
    jd: `We are hiring a Technical Product Manager to own our developer workflow and AI evaluation suite.

Responsibilities:
- Define product strategy, PRDs, and quarterly roadmap with engineering leads
- Partner with enterprise customers to uncover workflow bottlenecks
- Establish telemetry, activation metrics, and experimentation frameworks

Requirements:
- 4+ years in B2B SaaS or developer-tools product management
- Fluency in APIs, data pipelines, and iterative UX discovery`,
  },
};

const FOCUS_OPTIONS = [
  "System design",
  "Behavioral / STAR",
  "Live coding",
  "Architecture",
];

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { loading, report, setLoading } = useInterview();
  const [roleTitle, setRoleTitle] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState(null);
  const [selfDescription, setSelfDescription] = useState("");
  const [focusAreas, setFocusAreas] = useState(["System design"]);
  const [feedback, setFeedback] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const resumeInputRef = useRef(null);
  const jdReady = jobDescription.trim().length > 0;
  const resumeReady = Boolean(resume);
  const readyCount = (jdReady ? 1 : 0) + (resumeReady ? 1 : 0);

  const applyPreset = (key) => {
    const preset = ROLE_PRESETS[key];
    if (!preset) return;
    setRoleTitle(preset.role);
    setCompanyName(preset.company);
    setJobDescription(preset.jd);
    setFeedback(null);
  };

  const handleLoadSample = () => {
    applyPreset("mern");
    setResume({
      name: "Alex_Rivera_Resume_2026.pdf",
      size: 1.42 * 1024 * 1024,
    });
    setSelfDescription(
      "3.5 years building full-stack TypeScript & React apps, led MongoDB query optimization reducing p95 latency by 40%. Looking to sharpen system design and scaling trade-offs.",
    );
    setFeedback(null);
  };

  const toggleFocus = (area) => {
    setFocusAreas((prev) =>
      prev.includes(area)
        ? prev.filter((item) => item !== area)
        : [...prev, area],
    );
  };

  const selectResume = (file) => {
    if (!file) return;
    const validTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    const validExtension = /\.(pdf|doc|docx)$/i.test(file.name);
    if (!validExtension || (file.type && !validTypes.includes(file.type))) {
      setFeedback({
        type: "error",
        text: "Choose a PDF, DOC, or DOCX resume.",
      });
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setFeedback({
        type: "error",
        text: "Your resume must be 10 MB or smaller.",
      });
      return;
    }
    setResume(file);
    setFeedback(null);
  };

  const handleGenerate = async (event) => {
    event.preventDefault();
    if (!resumeReady || !jdReady) {
      setFeedback({
        type: "error",
        text: "Please upload your resume and enter a job description before generating.",
      });
      return;
    }

    if (!(resume instanceof File)) {
      setFeedback({
        type: "error",
        text: "Please upload a real resume file instead of using the sample file.",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await generateInterviewReport(
        jobDescription,
        selfDescription,
        resume,
      );
      const interviewReport = response.interviewReport;
      if (!interviewReport?._id) {
        throw new Error("The server did not return an interview report ID.");
      }

      setReport(interviewReport);
      toast.success("Interview report generated");
      navigate(`/interview/${interviewReport._id}`);
    } catch (error) {
      console.error(error);
      setFeedback({
        type: "error",
        text:
          error.response?.data?.message ||
          "Could not generate the interview report. Please try again.",
      });
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };
  const handleLogout = () => {
    logout();
    toast.success("logout successfully");
    navigate("/login");
  };
  const handleInterviewData = (e) => {
    e.stopPropagation();
    const interviewId = user?.interviewId?._id;
    if (interviewId == null) {
      return toast.error("No interview data found yet.");
    }
    navigate(`/interview/${interviewId}`);
  };
  if (loading) {
    return (
      <main className="grid min-h-[60vh] h-screen place-items-center bg-[#271c3d] px-6">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-5 text-slate-600 shadow-sm">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
          <h1 className="font-medium">Loading your interview plan...</h1>
        </div>
      </main>
    );
  }
  return (
    <div className="min-h-dvh w-full overflow-x-hidden flex flex-col bg-[#13121C] text-[#E4E1EE]">
      {/* Top Navigation Bar */}
      <header className="border-b border-[#464555] bg-[#0E0D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 min-h-16 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#635BFF] text-[#FEFAFF] flex items-center justify-center shrink-0">
              <Sparkles size={17} />
            </div>
            <span className="text-lg font-bold tracking-tight">PrepPulse</span>
          </div>

          <nav
            aria-label="Preparation steps"
            className="hidden md:flex items-center gap-4 text-xs font-semibold"
          >
            <div className="flex items-center gap-1.5 text-[#E4E1EE]">
              <span className="w-5 h-5 rounded-full bg-[#635BFF] text-[#FEFAFF] font-mono flex items-center justify-center">
                1
              </span>
              <span>Configure inputs</span>
            </div>
            <span className="w-6 h-px bg-[#464555]" aria-hidden="true" />
            <div className="flex items-center gap-1.5 text-[#918FA1]">
              <span className="w-5 h-5 rounded-full bg-[#2A2933] font-mono flex items-center justify-center">
                2
              </span>
              <span>Gap analysis</span>
            </div>
            <span className="w-6 h-px bg-[#464555]" aria-hidden="true" />
            <div className="flex items-center gap-1.5 text-[#918FA1]">
              <span className="w-5 h-5 rounded-full bg-[#2A2933] font-mono flex items-center justify-center">
                3
              </span>
              <span>Prep brief</span>
            </div>
          </nav>

          <button
            type="button"
            onClick={handleLoadSample}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2A2933] border border-[#464555] text-xs font-semibold text-[#E4E1EE] hover:bg-[#35343E] transition-colors"
          >
            <Zap size={15} />
            Load sample role
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2A2933] border border-[#464555] text-xs font-semibold text-[#E4E1EE] hover:bg-[#35343E] transition-colors"
          >
            <LogOut size={15} />
            Logout
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 min-w-0 max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-8 py-5 md:py-6">
        <section className="text-center max-w-2xl mx-auto mb-5 md:mb-6">
          <h1 className="text-3xl md:text-[44px] md:leading-[50px] font-extrabold tracking-tight text-[#E4E1EE] mb-2">
            Ace your next interview.
          </h1>
          <p className="text-base text-[#C7C4D8] leading-relaxed">
            Pair your resume with the target job description to generate a
            tailored prep brief, role-specific questions, and skill-gap notes.
            <span
              className="text-[#5060f5] cursor-pointer"
              onClick={handleInterviewData}
            >
              Get Load Your Interview Data
            </span>
          </p>
        </section>

        <form
          onSubmit={handleGenerate}
          className="grid min-w-0 grid-cols-1 xl:grid-cols-12 gap-4 xl:gap-5 items-stretch xl:h-[min(680px,calc(100dvh_-_330px))] xl:min-h-110"
        >
          {/* LEFT PANEL: Job Description */}
          <section className="min-w-0 xl:col-span-7 rounded-[20px] bg-[#1B1B24] border border-[#464555] p-4 sm:p-5 flex flex-col gap-3 overflow-hidden">
            <header className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#424088] text-[#B3B1FF] flex items-center justify-center shrink-0">
                  <BriefcaseBusiness size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#E4E1EE]">
                    Job description
                  </h2>
                  <p className="text-[13px] text-[#C7C4D8]">
                    Paste the role requirements you are targeting
                  </p>
                </div>
              </div>

              {jdReady && (
                <button
                  type="button"
                  onClick={() => {
                    setJobDescription("");
                    setRoleTitle("");
                    setCompanyName("");
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-[#C7C4D8] hover:bg-[#2A2933] hover:text-[#E4E1EE] transition-colors"
                >
                  <Trash2 size={14} />
                  Clear
                </button>
              )}
            </header>

            {/* Quick Role Presets */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-medium text-[#918FA1]">
                Quick fill:
              </span>
              {Object.entries(ROLE_PRESETS).map(([key, preset]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => applyPreset(key)}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-[#1F1F28] border border-[#464555] text-xs font-semibold text-[#C7C4D8] hover:border-[#C3C0FF] hover:text-[#E4E1EE] transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Optional Role & Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#C7C4D8]">
                  Target role
                </span>
                <input
                  type="text"
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  placeholder="e.g. MERN Stack Developer"
                  className="w-full rounded-lg bg-[#0E0D16] border border-[#464555] px-4 py-2 text-sm text-[#E4E1EE] placeholder:text-[#918FA1] focus:border-[#C3C0FF] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#C7C4D8]">
                  Company (optional)
                </span>
                <div className="relative flex items-center">
                  <Building2
                    size={16}
                    className="text-[#918FA1] absolute left-3 pointer-events-none"
                  />
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Linear, Vercel, or Series B"
                    className="w-full rounded-lg bg-[#0E0D16] border border-[#464555] pl-9 pr-4 py-2 text-sm text-[#E4E1EE] placeholder:text-[#918FA1] focus:border-[#C3C0FF] focus:outline-none"
                  />
                </div>
              </label>
            </div>

            {/* Textarea */}
            <label htmlFor="jobDescription" className="sr-only">
              Job description
            </label>
            <textarea
              id="jobDescription"
              name="jobDescription"
              value={jobDescription}
              onChange={(e) => {
                setJobDescription(e.target.value);
                setFeedback(null);
              }}
              placeholder={`Paste the complete job description here...

Example:
We are looking for a MERN Stack Developer with experience in React, Node.js, Express.js and MongoDB.

Responsibilities:
- Develop scalable web applications
- Design and maintain REST APIs
- Optimize database queries and schemas
- Collaborate across product and engineering`}
              className="w-full min-w-0 flex-1 min-h-[180px] xl:min-h-0 rounded-[14px] bg-[#0E0D16] border border-[#464555] p-4 text-sm leading-relaxed text-[#E4E1EE] placeholder:text-[#918FA1] resize-none focus:border-[#C3C0FF] focus:outline-none"
            />

            <footer className="flex items-center justify-between gap-4 pt-1">
              <span className="text-[13px] text-[#C7C4D8]">
                Include responsibilities and required skills for accurate gap
                matching
              </span>
              <span className="font-mono text-xs text-[#918FA1] tabular-nums shrink-0">
                {jobDescription.length.toLocaleString()} chars
              </span>
            </footer>
          </section>

          {/* RIGHT PANEL: Resume + Self Description + Submit */}
          <section className="min-w-0 xl:col-span-5 rounded-[20px] bg-[#1B1B24] border border-[#464555] p-4 sm:p-5 flex flex-col gap-4 xl:gap-4 overflow-y-auto">
            {/* Resume Upload */}
            <div className="flex flex-col gap-3 shrink-0">
              <header className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#424088] text-[#B3B1FF] flex items-center justify-center shrink-0">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#E4E1EE]">
                      Your resume
                    </h2>
                    <p className="text-[13px] text-[#C7C4D8]">
                      PDF, DOC, or DOCX up to 10 MB
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setResume({
                      name: "Alex_Rivera_Resume_2026.pdf",
                      size: 1.42 * 1024 * 1024,
                    });
                    setFeedback(null);
                  }}
                  className="text-xs font-semibold text-[#C3C0FF] hover:underline"
                >
                  Use sample
                </button>
              </header>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget))
                    setIsDragging(false);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  selectResume(e.dataTransfer.files?.[0]);
                }}
                className={`min-h-33 rounded-[14px] border-2 border-dashed bg-[#0E0D16] px-4 py-4 sm:px-5 flex items-center justify-center text-center transition-colors ${
                  resumeReady
                    ? "border-[#34D399]"
                    : isDragging
                      ? "border-[#C3C0FF] bg-[#24223A]"
                      : "border-[#464555] hover:border-[#C3C0FF]"
                }`}
              >
                <input
                  type="file"
                  id="resume"
                  ref={resumeInputRef}
                  accept=".pdf,.doc,.docx"
                  className="sr-only"
                  onChange={(e) => {
                    selectResume(e.target.files?.[0]);
                  }}
                />

                {resume ? (
                  <div className="w-full flex items-center gap-3 sm:gap-4 text-left">
                    <div className="w-11 h-11 rounded-lg bg-[#064E3B] text-[#A7F3D0] flex items-center justify-center shrink-0">
                      <FileText size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-[15px] font-semibold text-[#E4E1EE] truncate"
                        title={resume.name}
                      >
                        {resume.name}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-xs">
                        <span className="font-medium text-[#34D399]">
                          Ready for analysis
                        </span>
                        <span className="text-[#918FA1]">&bull;</span>
                        <span className="font-mono text-[#918FA1] tabular-nums">
                          {(resume.size / (1024 * 1024)).toFixed(2)} MB
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setResume(null);
                        if (resumeInputRef.current)
                          resumeInputRef.current.value = "";
                      }}
                      aria-label="Remove resume"
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-[#C7C4D8] hover:bg-[#2A2933] hover:text-[#FFB4AB] transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </div>
                ) : (
                  <div className="w-full flex flex-col items-center justify-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-[#2A2933] text-[#C3C0FF] flex items-center justify-center">
                      <UploadCloud size={24} />
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold text-[#E4E1EE]">
                        Drop your resume here
                      </p>
                      <p className="text-[13px] text-[#C7C4D8]">
                        or browse from your computer
                      </p>
                    </div>
                    <label
                      htmlFor="resume"
                      className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2A2933] border border-[#464555] text-sm font-semibold text-[#E4E1EE] hover:bg-[#35343E] cursor-pointer transition-colors"
                    >
                      <Paperclip size={15} />
                      Upload resume
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Self Description & Focus Chips */}
            <div className="min-h-[180px] xl:min-h-[150px] flex-1 flex flex-col gap-2.5">
              <div>
                <h2 className="text-lg font-bold text-[#E4E1EE]">
                  Self description
                </h2>
                <p className="text-[13px] text-[#C7C4D8]">
                  Optional context &amp; interview focus
                </p>
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Interview focus areas"
              >
                {FOCUS_OPTIONS.map((area) => {
                  const selected = focusAreas.includes(area);
                  return (
                    <button
                      key={area}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleFocus(area)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-medium transition-colors ${
                        selected
                          ? "bg-[#424088] border-[#C3C0FF] text-[#B3B1FF]"
                          : "bg-[#1F1F28] border-[#464555] text-[#C7C4D8] hover:border-[#C3C0FF]"
                      }`}
                    >
                      {selected && <Check size={12} />}
                      {area}
                    </button>
                  );
                })}
              </div>

              <label htmlFor="selfDescription" className="sr-only">
                Self description and interview focus
              </label>
              <textarea
                id="selfDescription"
                name="selfDescription"
                value={selfDescription}
                onChange={(e) => setSelfDescription(e.target.value)}
                placeholder="Highlight key projects, recent impact, or areas where you want extra practice..."
                className="w-full min-w-0 min-h-[120px] xl:min-h-0 flex-1 rounded-[14px] bg-[#0E0D16] border border-[#464555] p-4 text-sm text-[#E4E1EE] placeholder:text-[#918FA1] resize-none focus:border-[#C3C0FF] focus:outline-none"
              />
            </div>

            {/* Readiness & Submit */}
            <footer className="pt-3 mt-auto border-t border-[#464555] flex flex-col gap-3 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-4 text-[11px] font-medium">
                  <span
                    className={`inline-flex items-center gap-1.5 ${resumeReady ? "text-[#34D399]" : "text-[#918FA1]"}`}
                  >
                    {resumeReady ? (
                      <CheckCircle2 size={14} />
                    ) : (
                      <Circle size={14} />
                    )}
                    Resume
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 ${jdReady ? "text-[#34D399]" : "text-[#918FA1]"}`}
                  >
                    {jdReady ? (
                      <CheckCircle2 size={14} />
                    ) : (
                      <Circle size={14} />
                    )}
                    Job description
                  </span>
                </div>
                <span
                  className={`font-mono text-xs tabular-nums ${readyCount === 2 ? "text-[#34D399]" : "text-[#918FA1]"}`}
                >
                  {readyCount} / 2 required
                </span>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#635BFF] text-[#FEFAFF] text-sm font-semibold hover:bg-[#4C42E9] active:scale-[0.99] transition-colors"
              >
                <Sparkles size={17} />
                <span>Generate Interview Report</span>
                <ArrowRight size={17} />
              </button>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg px-4 py-2.5 text-[13px] flex items-center gap-2 ${
                    feedback.type === "error"
                      ? "bg-[#93000A] text-[#FFDAD6]"
                      : "bg-[#064E3B] text-[#A7F3D0]"
                  }`}
                >
                  {feedback.type === "error" ? (
                    <AlertCircle size={16} />
                  ) : (
                    <CheckCircle2 size={16} />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}
            </footer>
          </section>
        </form>

        {/* Bottom Capability Strip */}
        <footer className="mt-5 pt-4 border-t border-[#464555] flex flex-wrap items-center justify-between gap-3 text-[#C7C4D8]">
          <div className="flex flex-wrap items-center gap-6 text-[13px]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={17} className="text-[#34D399]" />
              <span>Encrypted resume handling</span>
            </div>
            <div className="flex items-center gap-1.5">
              <HelpCircle size={17} className="text-[#C3C0FF]" />
              <span>Role-matched question bank</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BarChart3 size={17} className="text-[#FFB68F]" />
              <span>Actionable skill-gap summary</span>
            </div>
          </div>
          <span className="text-[11px] font-medium text-[#918FA1]">
            PrepPulse AI Workspace
          </span>
        </footer>
      </main>
    </div>
  );
};

export default Home;
