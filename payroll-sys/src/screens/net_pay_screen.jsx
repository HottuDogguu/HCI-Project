import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { EMPLOYEES } from "../data/payrollData";
import { calcNetPay, money } from "../utils/payrollCalculations";
import { Field, OutputLine, ScreenShell, inputClass } from "../components/UI";

function NetPayScreen({ onBack }) {
  const [employeeName, setEmployeeName] = useState(EMPLOYEES[0].name);
  const [grossPay, setGrossPay] = useState("");
  const [taxDeduction, setTaxDeduction] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const employee = EMPLOYEES.find((e) => e.name === employeeName);

  function handleCalculate() {
    const gp = parseFloat(grossPay);
    const td = parseFloat(taxDeduction);
    if (!gp || gp <= 0) {
      setError("Enter a valid Gross Pay amount.");
      setResult(null);
      return;
    }
    if (td === undefined || isNaN(td) || td < 0) {
      setError("Enter a valid Tax Deduction amount.");
      setResult(null);
      return;
    }
    setError("");
    const r = calcNetPay({ grossPay: gp, taxDeduction: td, benefits: employee.benefits });
    setResult(r);
  }

  return (
    <ScreenShell title="[ 3 ] FIND THE NET PAY" onBack={onBack}>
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
        <Field label="Benefits & Other Deductions (auto)">
          <input className={inputClass} disabled value={money(employee.benefits)} />
        </Field>
        <Field label="Gross Pay ($)">
          <input
            className={inputClass}
            type="number"
            min="0"
            value={grossPay}
            onChange={(e) => setGrossPay(e.target.value)}
            placeholder="from Menu 1"
          />
        </Field>
        <Field label="Tax Deduction ($)">
          <input
            className={inputClass}
            type="number"
            min="0"
            value={taxDeduction}
            onChange={(e) => setTaxDeduction(e.target.value)}
            placeholder="from Menu 2"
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
          <OutputLine>Gross Pay .......... {money(parseFloat(grossPay))}</OutputLine>
          <OutputLine>Tax Deduction ...... {money(parseFloat(taxDeduction))}</OutputLine>
          <OutputLine>Benefits & Other ... {money(employee.benefits)}</OutputLine>
          <OutputLine>
            Total Deductions ... {money(result.totalDeductions)}
          </OutputLine>
          <OutputLine tone="success">
            <CheckCircle2 size={14} /> NET PAY = {money(result.netPay)}
          </OutputLine>
        </div>
      )}
    </ScreenShell>
  );
}

export default NetPayScreen;
