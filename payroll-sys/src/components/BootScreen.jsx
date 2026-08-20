import { useState, useEffect } from "react";
import { Terminal } from "lucide-react";

const BOOT_LINES = [
  "INITIALIZING PAYROLL-SYS v1.0 ...",
  "LOADING REFERENCE TABLES ......... OK",
  "LOADING TAX SCHEDULES ............ OK",
  "20 EMPLOYEE RECORDS FOUND",
  "5 STATE TAX PROFILES LOADED",
  "SYSTEM READY.",
];

function BootScreen({ onEnter }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIdx < BOOT_LINES.length) {
      const t = setTimeout(() => setLineIdx((i) => i + 1), 260);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setDone(true), 200);
      return () => clearTimeout(t);
    }
  }, [lineIdx]);

  return (
    <div className="flex flex-col gap-6 py-2">
      <div className="flex flex-col gap-1.5 text-sm">
        {BOOT_LINES.slice(0, lineIdx).map((l, i) => (
          <div key={i} className="text-emerald-400">
            <span className="text-neutral-600">$ </span>
            {l}
          </div>
        ))}
      </div>
      {done && (
        <button
          className="self-start inline-flex items-center gap-2 bg-transparent text-emerald-400 border border-emerald-800 px-4 py-2.5 font-mono text-xs tracking-wide rounded hover:bg-emerald-900 animate-pulse"
          onClick={onEnter}
        >
          <Terminal size={16} /> PRESS TO ENTER SYSTEM
        </button>
      )}
    </div>
  );
}

export default BootScreen;
