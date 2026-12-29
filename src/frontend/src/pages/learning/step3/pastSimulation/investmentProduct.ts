import type { InvestmentProduct, PastSimulationForm } from "../../../../types/investment";

export function productLabel(name: string) {
  return name === "sp500tr" ? "S&P500（トータルリターン）" : name;
}

export function productPeriod(product: InvestmentProduct) {
  const [startYear, startMonth] = product.startDate.split("-").map(Number);
  const [endYear, endMonth] = product.endDate.split("-").map(Number);
  return { startYear, startMonth, endYear, endMonth };
}

type Period = ReturnType<typeof productPeriod>;

export function monthBounds(period: Period, year: number) {
  return {
    min: year === period.startYear ? period.startMonth : 1,
    max: year === period.endYear ? period.endMonth : 12,
  };
}

export function fitPeriod(form: PastSimulationForm, product: InvestmentProduct) {
  const period = productPeriod(product);
  const next = { ...form };
  for (const prefix of ["start", "end"] as const) {
    const year = Math.max(period.startYear, Math.min(period.endYear, form[`${prefix}Year`]));
    const { min, max } = monthBounds(period, year);
    next[`${prefix}Year`] = year;
    next[`${prefix}Month`] = Math.max(min, Math.min(max, form[`${prefix}Month`]));
  }
  return next;
}
