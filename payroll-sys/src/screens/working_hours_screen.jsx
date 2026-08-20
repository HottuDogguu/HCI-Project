import { useState } from "react";
import { AlertCircle, CheckCircle2, Plus, Trash2 } from "lucide-react";
import { calcWorkingHours } from "../utils/payrollCalculations";
import { Field, OutputLine, ScreenShell, inputClass } from "../components/UI";

function WorkingHoursScreen({ onBack }) {
  const [date, setDate] = useState("");
  const [enterTime, setEnterTime] = useState("");
  const [exitTime, setExitTime] = useState("");
  const [error, setError] = useState("");
  const [log, setLog] = useState([]);

  function handleAdd() {
    if (!date || !enterTime || !exitTime) {
      setError("Please fill in Date, Enter Time, and Exit Time.");
      return;
    }
    if (exitTime <= enterTime) {
      setError("Exit Time must be later than Enter Time.");
      return;
    }
    setError("");
    const r = calcWorkingHours({ enterTime, exitTime });
    setLog((prev) => [...prev, { date, enterTime, exitTime, ...r }]);
    setDate("");
    setEnterTime("");
    setExitTime("");
  }

  function handleRemove(idx) {
    setLog((prev) => prev.filter((_, i) => i !== idx));
  }

  return (
    <ScreenShell title="[ 4 ] CALCULATE WORKING HOURS" onBack={onBack}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        <Field label="Date">
          <input
            className={inputClass}
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Field>
        <Field label="Enter Time">
          <input
            className={inputClass}
            type="time"
            value={enterTime}
            onChange={(e) => setEnterTime(e.target.value)}
          />
        </Field>
        <Field label="Exit Time">
          <input
            className={inputClass}
            type="time"
            value={exitTime}
            onChange={(e) => setExitTime(e.target.value)}
          />
        </Field>
      </div>

      <button
        className="self-start inline-flex items-center gap-2 bg-emerald-900 text-emerald-50 border-0 px-4 py-2.5 rounded font-mono text-xs tracking-wide hover:bg-emerald-500 hover:text-emerald-950"
        onClick={handleAdd}
      >
        <Plus size={14} /> ADD ENTRY
      </button>

      {error && (
        <div className="flex items-center gap-2 text-red-400 text-xs bg-red-900/20 border border-red-800 px-3 py-2.5 rounded">
          <AlertCircle size={14} /> {error}
        </div>
      )}

      {log.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr>
                <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">Date</th>
                <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">Enter</th>
                <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">Exit</th>
                <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">Worked (h)</th>
                <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">Late (h)</th>
                <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">OT (h)</th>
                <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap"></th>
              </tr>
            </thead>
            <tbody>
              {log.map((row, i) => (
                <tr key={i}>
                  <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{row.date}</td>
                  <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{row.enterTime}</td>
                  <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{row.exitTime}</td>
                  <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{row.timeWorked.toFixed(2)}</td>
                  <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{row.lateEntry.toFixed(2)}</td>
                  <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{row.overtime.toFixed(2)}</td>
                  <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">
                    <button
                      className="bg-transparent border-0 text-neutral-500 cursor-pointer p-1 hover:text-red-400"
                      onClick={() => handleRemove(i)}
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </ScreenShell>
  );
}

export default WorkingHoursScreen;
