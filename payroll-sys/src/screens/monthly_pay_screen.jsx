import { useState } from "react";
import { AlertCircle, CheckCircle2, Plus, Trash2 } from "lucide-react";
import { calcDailyPay, calcWorkingHours, money } from "../utils/payrollCalculations";
import { Field, OutputLine, ScreenShell, inputClass } from "../components/UI";

function MonthlyPayScreen({ onBack }) {
  const [perHourPay, setPerHourPay] = useState("15");
  const [overtimePay, setOvertimePay] = useState("22.5");
  const [lateFineRate, setLateFineRate] = useState("5");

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
    const php = parseFloat(perHourPay);
    const otp = parseFloat(overtimePay);
    const lfr = parseFloat(lateFineRate);
    if (!php || !otp || isNaN(lfr)) {
      setError("Enter valid Per Hour Pay, Overtime Pay, and Late Fine rate.");
      return;
    }
    setError("");
    const hrs = calcWorkingHours({ enterTime, exitTime });
    const pay = calcDailyPay({
      ...hrs,
      perHourPay: php,
      overtimePay: otp,
      lateFineRate: lfr,
    });
    setLog((prev) => [...prev, { date, enterTime, exitTime, ...hrs, ...pay }]);
    setDate("");
    setEnterTime("");
    setExitTime("");
  }

  function handleRemove(idx) {
    setLog((prev) => prev.filter((_, i) => i !== idx));
  }

  const monthlyTotal = log.reduce((sum, r) => sum + r.actualPay, 0);

  return (
    <ScreenShell title="[ 5 ] CALCULATE THE MONTHLY PAY OF AN EMPLOYEE" onBack={onBack}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        <Field label="Per Hour Pay ($)">
          <input
            className={inputClass}
            type="number"
            value={perHourPay}
            onChange={(e) => setPerHourPay(e.target.value)}
          />
        </Field>
        <Field label="Overtime Pay ($/hr)">
          <input
            className={inputClass}
            type="number"
            value={overtimePay}
            onChange={(e) => setOvertimePay(e.target.value)}
          />
        </Field>
        <Field label="Late Fine ($/hr late)">
          <input
            className={inputClass}
            type="number"
            value={lateFineRate}
            onChange={(e) => setLateFineRate(e.target.value)}
          />
        </Field>
      </div>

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
        <Plus size={14} /> ADD DAY
      </button>

      {error && (
        <div className="flex items-center gap-2 text-red-400 text-xs bg-red-900/20 border border-red-800 px-3 py-2.5 rounded">
          <AlertCircle size={14} /> {error}
        </div>
      )}

      {log.length > 0 && (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr>
                  <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">Date</th>
                  <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">Worked (h)</th>
                  <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">Late (h)</th>
                  <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">OT (h)</th>
                  <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">Daily Pay</th>
                  <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">Tax (12%)</th>
                  <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap">Actual Pay</th>
                  <th className="text-left text-neutral-500 font-semibold border-b border-neutral-800 px-2.5 py-2 whitespace-nowrap"></th>
                </tr>
              </thead>
              <tbody>
                {log.map((row, i) => (
                  <tr key={i}>
                    <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{row.date}</td>
                    <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{row.timeWorked.toFixed(2)}</td>
                    <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{row.lateEntry.toFixed(2)}</td>
                    <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{row.overtime.toFixed(2)}</td>
                    <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{money(row.dailyPay)}</td>
                    <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{money(row.tax)}</td>
                    <td className="border-b border-neutral-800 px-2.5 py-2 text-neutral-100 whitespace-nowrap">{money(row.actualPay)}</td>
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
          <div className="bg-neutral-900 border border-neutral-800 rounded-md px-4 py-4 flex flex-col gap-1 text-sm">
            <OutputLine tone="success">
              <CheckCircle2 size={14} /> MONTHLY PAY TOTAL = {money(monthlyTotal)}
            </OutputLine>
          </div>
        </>
      )}
    </ScreenShell>
  );
}

export default MonthlyPayScreen;
