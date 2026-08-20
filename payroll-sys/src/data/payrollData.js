const EMPLOYEES = [
  { name: "Rachel",    state: "Michigan",  hourlyPay: 17, benefits: 100 },
  { name: "Ross",      state: "Michigan",  hourlyPay: 19, benefits: 19 },
  { name: "Joey",      state: "Colorado",  hourlyPay: 10, benefits: 42 },
  { name: "Chandler",  state: "Indiana",   hourlyPay: 15, benefits: 80 },
  { name: "Monica",    state: "Michigan",  hourlyPay: 22, benefits: 87 },
  { name: "Phoebe",    state: "Illinois",  hourlyPay: 15, benefits: 89 },
  { name: "Ben",       state: "Illinois",  hourlyPay: 10, benefits: 41 },
  { name: "Adam",      state: "Indiana",   hourlyPay: 15, benefits: 40 },
  { name: "Rowan",     state: "Colorado",  hourlyPay: 15, benefits: 75 },
  { name: "Ellie",     state: "Illinois",  hourlyPay: 15, benefits: 90 },
  { name: "Britt",     state: "Michigan",  hourlyPay: 14, benefits: 64 },
  { name: "Alan",      state: "Illinois",  hourlyPay: 17, benefits: 46 },
  { name: "Hamish",    state: "Michigan",  hourlyPay: 13, benefits: 47 },
  { name: "Byron",     state: "Colorado",  hourlyPay: 15, benefits: 101 },
  { name: "Bettjeman", state: "Utah",      hourlyPay: 15, benefits: 73 },
  { name: "Harwood",   state: "Colorado",  hourlyPay: 14, benefits: 54 },
  { name: "Clark",     state: "Utah",      hourlyPay: 15, benefits: 79 },
  { name: "Morrison",  state: "Indiana",   hourlyPay: 15, benefits: 42 },
  { name: "Parkinson", state: "Utah",      hourlyPay: 15, benefits: 18 },
  { name: "Coll",      state: "Colorado",  hourlyPay: 15, benefits: 16 },
];

const STATE_TAX = {
  Colorado: 0.0463,
  Illinois: 0.0495,
  Indiana: 0.0323,
  Michigan: 0.0425,
  Utah: 0.05,
};

const FEDERAL_TAX = 0.052;
const SOCIAL_SECURITY_TAX = 0.062;
const MEDICARE_TAX = 0.0145;

export {
  EMPLOYEES,
  STATE_TAX,
  FEDERAL_TAX,
  SOCIAL_SECURITY_TAX,
  MEDICARE_TAX,
};