import React from "react";

const Loading = ({ text }) => {
  return (
    <main className="grid min-h-[60vh] h-screen place-items-center bg-[#271c3d] px-6">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-5 text-slate-600 shadow-sm scale-150">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
        <h1 className="font-medium">{text}</h1>
      </div>
    </main>
  );
};

export default Loading;
