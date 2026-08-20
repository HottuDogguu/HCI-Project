import { useState, useEffect, useRef } from "react";
import { AlertCircle } from "lucide-react";

const MENU_ITEMS = [
  { key: "1", label: "Find the Gross Pay" },
  { key: "2", label: "Calculate the Tax Deduction Amount" },
  { key: "3", label: "Find the Net Pay" },
  { key: "4", label: "Calculate Working Hours" },
  { key: "5", label: "Calculate the Monthly Pay of an Employee" },
  { key: "x", label: "Exit" },
];

function MainMenu({ onSelect }) {
  const [entry, setEntry] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current && inputRef.current.focus();
  }, []);

  function submit(val) {
    const choice = (val ?? entry).trim().toLowerCase();
    const found = MENU_ITEMS.find((m) => m.key === choice);
    if (!found) {
      setError(`Invalid selection: "${val ?? entry}". Please choose 1-5 or x.`);
      setEntry("");
      return;
    }
    setError("");
    setEntry("");
    onSelect(found.key);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="text-xl font-bold tracking-wide text-neutral-100">
          PAYROLL MANAGEMENT SYSTEM
        </div>
        <div className="mt-1.5 text-xs text-neutral-500">
          Welcome. This program helps you compute employee pay, taxes, and
          working hours.
        </div>
      </div>

      <div className="border border-neutral-800 bg-neutral-900 rounded-md p-5">
        <div className="text-amber-300 text-sm tracking-widest font-bold">
          MAIN MENU
        </div>
        <div className="mt-1.5 text-xs text-neutral-500">
          Please choose by tapping the number of the operation you need to do:
        </div>
        <div className="mt-4 flex flex-col gap-0.5">
          {MENU_ITEMS.map((m) => (
            <button
              key={m.key}
              className="flex items-center gap-3 bg-transparent border-0 text-neutral-100 font-mono text-sm text-left px-2.5 py-2 rounded hover:bg-emerald-900/40 hover:text-emerald-400 w-full"
              onClick={() => submit(m.key)}
            >
              <span className="text-emerald-400 w-10 flex-shrink-0 inline-block">
                [ {m.key} ]
              </span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2.5 text-sm text-neutral-500 border-t border-dashed border-neutral-800 pt-4">
          <span>Enter here: --&gt;</span>
          <input
            ref={inputRef}
            className="w-16 bg-black border border-neutral-800 text-emerald-400 font-mono px-2 py-1.5 rounded text-center lowercase focus:outline-none focus:border-emerald-700"
            value={entry}
            onChange={(e) => setEntry(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            maxLength={1}
            placeholder="1-5 or x"
          />
          <button
            className="bg-emerald-900 text-emerald-50 border-0 px-3.5 py-1.5 rounded font-mono text-xs tracking-wide hover:bg-emerald-500 hover:text-emerald-950"
            onClick={() => submit()}
          >
            GO
          </button>
        </div>

        {error && (
          <div className="mt-3 flex items-center gap-2 text-red-400 text-xs bg-red-900/20 border border-red-800 px-3 py-2.5 rounded">
            <AlertCircle size={14} /> {error}
          </div>
        )}
      </div>
    </div>
  );
}

export default MainMenu;
