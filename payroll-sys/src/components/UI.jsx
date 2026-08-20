import React from "react";
import { ArrowLeft } from "lucide-react";

const money = (n) =>
  (n < 0 ? "-$" : "$") + Math.abs(n).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const inputClass =
  "bg-neutral-900 border border-neutral-800 text-neutral-100 font-mono text-sm px-2.5 py-2 rounded focus:outline-none focus:border-emerald-700 disabled:text-emerald-400 disabled:opacity-90 w-full";

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5 text-xs text-neutral-500 tracking-wide">
      <span>{label}</span>
      {children}
    </label>
  );
}

function OutputLine({ children, tone }) {
  if (tone === "success") {
    return (
      <div className="text-emerald-400 flex items-center gap-2 mt-1.5 font-bold whitespace-pre">
        {children}
      </div>
    );
  }
  return <div className="text-neutral-100 whitespace-pre">{children}</div>;
}

function ScreenShell({ title, onBack, children }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4 border-b border-neutral-800 pb-3.5">
        <button
          className="flex items-center gap-1.5 bg-transparent border border-neutral-800 text-neutral-500 text-xs tracking-wide px-2.5 py-1.5 rounded hover:text-emerald-400 hover:border-emerald-800"
          onClick={onBack}
        >
          <ArrowLeft size={14} /> MAIN MENU
        </button>
        <span className="text-sm tracking-wide text-amber-300 font-bold">
          {title}
        </span>
      </div>
      <div className="flex flex-col gap-5">{children}</div>
    </div>
  );
}

export { Field, OutputLine, ScreenShell, inputClass };
