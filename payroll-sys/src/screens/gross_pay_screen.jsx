import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { EMPLOYEES } from "../data/payrollData";
import { calcGrossPay, money } from "../utils/payrollCalculations";
import { Field, OutputLine, ScreenShell, inputClass } from "../components/UI";

function GrossPayScreen({ onBack }) {
  const [employeeName, setEmployeeName] = useState(EMPLOYEES[0].name);
  const [regularHrs, setRegularHrs] = useState("");
  const [ptoHrs, setPtoHrs] = useState("");
  const [otHrs, setOtHrs] = useState("");
  const [nontaxable, setNontaxable] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const employee = EMPLOYEES.find((e) => e.name === employeeName);

  function handleCalculate() {
    const reg = parseFloat(regularHrs) || 0;
    const pto = parseFloat(ptoHrs) || 0;
    const ot = parseFloat(otHrs) || 0;
    const nt = parseFloat(nontaxable) || 0;

    if (reg < 0 || pto < 0 || ot < 0 || nt < 0) {
      setError("Values cannot be negative. Please re-enter.");
      setResult(null);
      return;
    }
    if (reg === 0 && pto === 0 && ot === 0) {
      setError("Enter at least one of Regular / PTO / Overtime hours.");
      setResult(null);
      return;
    }
    setError("");
    const r = calcGrossPay({
      hourlyPay: employee.hourlyPay,
      regularHrs: reg,
      ptoHrs: pto,
      otHrs: ot,
      nontaxable: nt,
    });
    setResult({ ...r, employee });
  }

  return (
    <ScreenShell title="[ 1 ] FIND THE GROSS PAY" onBack={onBack}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        <Field label="Employee">
          <select
            className={inputClass}
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
          >
            {EMPLOYEES.map((e) => (
              <option key={e.name} value={e.name}>
                {e.name} — {e.state}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Hourly Pay (auto)">
          <input className={inputClass} disabled value={money(employee.hourlyPay)} />
        </Field>
        <Field label="Regular Hours">
          <input
            className={inputClass}
            type="number"
            min="0"
            value={regularHrs}
            onChange={(e) => setRegularHrs(e.target.value)}
            placeholder="e.g. 152"
          />
        </Field>
        <Field label="Paid Time Off (hrs)">
          <input
            className={inputClass}
            type="number"
            min="0"
            value={ptoHrs}
            onChange={(e) => setPtoHrs(e.target.value)}
            placeholder="e.g. 10"
          />
        </Field>
        <Field label="Overtime (hrs)">
          <input
            className={inputClass}
            type="number"
            min="0"
            value={otHrs}
            onChange={(e) => setOtHrs(e.target.value)}
            placeholder="e.g. 6"
          />
        </Field>
        <Field label="Nontaxable Income ($)">
          <input
            className={inputClass}
            type="number"
            min="0"
            value={nontaxable}
            onChange={(e) => setNontaxable(e.target.value)}
            placeholder="e.g. 30"
          />
        </Field>
      </div>

      <button
        className="self-start inline-flex items-center gap-2 bg-emerald-900 text-emerald-50 border-0 px-4 py-2.5 rounded font-mono text-xs tracking-wide hover:bg-emerald-500 hover:text-emerald-950"
        onClick={handleCalculate}
      >
        RUN CALCULATION
      </button>

      {error && (
        <div className="flex items-center gap-2 text-red-400 text-xs bg-red-900/20 border border-red-800 px-3 py-2.5 rounded">
          <AlertCircle size={14} /> {error}
        </div>
      )}

      {result && (
        <div className="bg-neutral-900 border border-neutral-800 rounded-md px-4 py-4 flex flex-col gap-1 text-sm">
          <OutputLine>Regular Pay ....... {money(result.regularPay)}</OutputLine>
          <OutputLine>PTO Pay ........... {money(result.ptoPay)}</OutputLine>
          <OutputLine>
            Overtime Pay (1.25x) {money(result.overtimePay)}
          </OutputLine>
          <OutputLine>Nontaxable Income . {money(parseFloat(nontaxable) || 0)}</OutputLine>
          <OutputLine tone="success">
            <CheckCircle2 size={14} /> GROSS PAY = {money(result.grossPay)}
          </OutputLine>
        </div>
      )}
    </ScreenShell>
  );
}

export default GrossPayScreen;
