import {
  STATE_TAX,
  FEDERAL_TAX,
  SOCIAL_SECURITY_TAX,
  MEDICARE_TAX,
} from "../data/payrollData";

function calcGrossPay({
  hourlyPay,
  regularHrs,
  ptoHrs,
  otHrs,
  nontaxable,
}) {
  const regularPay = regularHrs * hourlyPay;
  const ptoPay = ptoHrs * hourlyPay;
  const overtimePay = otHrs * hourlyPay * 1.25;

  const taxablePay = regularPay + ptoPay + overtimePay;
  const grossPay = taxablePay + nontaxable;

  return {
    regularPay,
    ptoPay,
    overtimePay,
    taxablePay,
    grossPay,
  };
}

function calcTaxDeduction({ taxablePay, state }) {
  const combinedRate =
    STATE_TAX[state] +
    FEDERAL_TAX +
    SOCIAL_SECURITY_TAX +
    MEDICARE_TAX;

  const taxDeduction = taxablePay * combinedRate;

  return {
    combinedRate,
    taxDeduction,
  };
}

function calcNetPay({
  grossPay,
  taxDeduction,
  benefits,
}) {
  const totalDeductions = taxDeduction + benefits;
  const netPay = grossPay - totalDeductions;

  return {
    totalDeductions,
    netPay,
  };
}

function timeStringToHours(t) {
  // "HH:MM" 24-hour string -> decimal hours
  if (!t) return null;

  const [h, m] = t.split(":").map(Number);

  return h + m / 60;
}

function calcWorkingHours({
  enterTime,
  exitTime,
}) {
  const enterHrs = timeStringToHours(enterTime);
  const exitHrs = timeStringToHours(exitTime);

  const timeWorked = Math.max(0, exitHrs - enterHrs);

  const lateEntry =
    enterHrs > 10
      ? enterHrs - 10
      : 0;

  const overtime =
    timeWorked > 8
      ? timeWorked - 8
      : 0;

  return {
    timeWorked,
    lateEntry,
    overtime,
  };
}

function calcDailyPay({
  timeWorked,
  lateEntry,
  overtime,
  perHourPay,
  overtimePay,
  lateFineRate,
}) {
  const regularHours = Math.min(8, timeWorked);

  const dailyPay =
    regularHours * perHourPay +
    overtime * overtimePay -
    lateEntry * lateFineRate;

  const tax = dailyPay * 0.12;

  const actualPay = dailyPay - tax;

  return {
    regularHours,
    dailyPay,
    tax,
    actualPay,
  };
}

const money = (n) =>
  (n < 0 ? "-$" : "$") +
  Math.abs(n)
    .toFixed(2)
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export {
  calcGrossPay,
  calcTaxDeduction,
  calcNetPay,
  timeStringToHours,
  calcWorkingHours,
  calcDailyPay,
  money,
};