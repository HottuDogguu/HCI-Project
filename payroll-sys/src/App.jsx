import { useState } from "react";

import BootScreen from "./components/BootScreen";
import MainMenu from "./components/MainMenu";
import ExitScreen from "./components/ExitScreen";

import GrossPayScreen from "./screens/gross_pay_screen";
import TaxDeductionScreen from "./screens/tax_deduction_screen";
import NetPayScreen from "./screens/net_pay_screen";
import WorkingHoursScreen from "./screens/working_hours_screen";
import MonthlyPayScreen from "./screens/monthly_pay_screen";

function PayrollMenuProgram() {
  const [screen, setScreen] = useState("boot");

  function goToMenu() {
    setScreen("menu");
  }

  function handleMenuSelect(key) {
    if (key === "x") {
      setScreen("exit");
      return;
    }

    setScreen("m" + key);
  }

  let body;

  if (screen === "boot") {
    body = <BootScreen onEnter={goToMenu} />;
  }

  else if (screen === "menu") {
    body = <MainMenu onSelect={handleMenuSelect} />;
  }

  else if (screen === "m1") {
    body = <GrossPayScreen onBack={goToMenu} />;
  }

  else if (screen === "m2") {
    body = <TaxDeductionScreen onBack={goToMenu} />;
  }

  else if (screen === "m3") {
    body = <NetPayScreen onBack={goToMenu} />;
  }

  else if (screen === "m4") {
    body = <WorkingHoursScreen onBack={goToMenu} />;
  }

  else if (screen === "m5") {
    body = <MonthlyPayScreen onBack={goToMenu} />;
  }

  else if (screen === "exit") {
    body = (
      <ExitScreen
        onRestart={() => setScreen("boot")}
      />
    );
  }

  return (
    <div className="relative bg-black text-neutral-100 font-mono rounded-xl border border-neutral-800 overflow-hidden shadow-2xl">

      {/* CRT scanline effect */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-neutral-900 border-b border-neutral-800">

        <span className="w-2.5 h-2.5 rounded-full bg-red-500" />

        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />

        <span className="w-2.5 h-2.5 rounded-full bg-green-500" />

        <span className="ml-2 text-xs tracking-widest text-neutral-500 uppercase">
          PAYROLL-SYS — MENU DRIVEN PROGRAM
        </span>

      </div>

      {/* Main content */}
      <div
        className="p-7"
        style={{
          minHeight: "560px",
        }}
      >
        {body}
      </div>

    </div>
  );
}

export default PayrollMenuProgram;