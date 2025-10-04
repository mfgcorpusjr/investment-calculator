export type FormData = {
  initialInvestment: number;
  annualInvestment: number;
  expectedReturn: number;
  duration: number;
};

export type Investment = {
  year: number;
  interest: number;
  valueEndOfYear: number;
  annualInvestment: number;
};
