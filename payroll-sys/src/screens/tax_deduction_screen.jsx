import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { EMPLOYEES } from "../data/payrollData";
import { calcTaxDeduction, money } from "../utils/payrollCalculations";
import { Field, OutputLine, ScreenShell, inputClass } from "../components/UI";

function TaxDeductionScreen({ onBack }) {
  const [employeeName, setEmployeeName] = useState(EMPLOYEES[0].name);
  const [taxablePay, setTaxablePay] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const employee = EMPLOYEES.find((e) => e.name === employeeName);

  function handleCalculate() {
    const tp = parseFloat(taxablePay);
    if (!tp || tp <= 0) {
      setError("Enter a valid taxable pay amount greater than 0.");
      setResult(null);
      return;
    }
    setError("");
    const r = calcTaxDeduction({ taxablePay: tp, state: employee.state });
    setResult(r);
  }

  return (
    <ScreenShell title="[ 2 ] CALCULATE THE TAX DEDUCTION AMOUNT" onBack={onBack}>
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
        <Field label={`State Tax Rate (${employee.state})`}>
          <input
            className={inputClass}
            disabled
            value={(STATE_TAX[employee.state] * 100).toFixed(2) + "%"}
          />
        </Field>
        <Field label="Taxable Pay ($)">
          <input
            className={inputClass}
            type="number"
            min="0"
            value={taxablePay}
            onChange={(e) => setTaxablePay(e.target.value)}
            placeholder="Regular + PTO + Overtime pay, excl. nontaxable income"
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
          <OutputLine>State Tax .......... {(STATE_TAX[employee.state] * 100).toFixed(2)}%</OutputLine>
          <OutputLine>Federal Tax ........ {(FEDERAL_TAX * 100).toFixed(1)}%</OutputLine>
          <OutputLine>Social Security .... {(SOCIAL_SECURITY_TAX * 100).toFixed(1)}%</OutputLine>
          <OutputLine>Medicare Tax ....... {(MEDICARE_TAX * 100).toFixed(2)}%</OutputLine>
          <OutputLine>
            Combined Rate ...... {(result.combinedRate * 100).toFixed(2)}%
          </OutputLine>
          <OutputLine tone="success">
            <CheckCircle2 size={14} /> TAX DEDUCTION = {money(result.taxDeduction)}
          </OutputLine>
        </div>
      )}
    </ScreenShell>
  );
}

export default TaxDeductionScreen;
