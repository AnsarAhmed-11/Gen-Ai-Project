import React from "react";
import { Sparkles } from "lucide-react";
const NewLoader = ({message}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090812]/75 px-4 backdrop-blur-sm"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#464555] bg-[#1B1B24] p-7 text-center shadow-2xl shadow-black/40 sm:p-9">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#424088] text-[#C3C0FF]">
          <Sparkles size={25} className="animate-pulse" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-bold tracking-tight text-[#E4E1EE] sm:text-2xl">
          {message}
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#C7C4D8]">
          We’re reviewing your resume against the role and preparing tailored
          questions and insights.
        </p>
        <div className="mx-auto mt-6 h-1.5 w-full overflow-hidden rounded-full bg-[#2A2933]">
          <div className="h-full w-1/2 animate-[loading-progress_1.4s_ease-in-out_infinite] rounded-full bg-[#8B85FF]" />
        </div>
        <p className="mt-3 text-xs font-medium tracking-wide text-[#918FA1]">
          This usually takes a few moments
        </p>
      </div>
    </div>
  );
};

export default NewLoader;
