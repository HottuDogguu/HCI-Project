import { Terminal, Power } from "lucide-react";

function ExitScreen({ onRestart }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2.5 text-emerald-400 text-center py-24">
      <Power size={28} />
      <div className="text-lg tracking-wide font-bold mt-1.5">SESSION TERMINATED</div>
      <div className="text-neutral-500 text-xs mb-3">
        Thank you for using PAYROLL-SYS v1.0
      </div>
      <button
        className="inline-flex items-center gap-2 bg-transparent text-emerald-400 border border-emerald-800 px-4 py-2.5 font-mono text-xs tracking-wide rounded hover:bg-emerald-900"
        onClick={onRestart}
      >
        <Terminal size={16} /> RESTART SYSTEM
      </button>
    </div>
  );
}

export default ExitScreen;
