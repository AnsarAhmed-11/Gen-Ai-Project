import React from "react";

const Loading = ({ text }) => {
  return (
    <main className="grid min-h-[60vh] h-screen w-full place-items-center bg-[#1b1920] px-6">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#263d2c] px-6 py-5 text-slate-600 shadow-sm scale-150">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-900" />
        <h1 className="font-medium text-[#84938E]">{text}</h1>
      </div>
    </main>
  );
};

export default Loading;
