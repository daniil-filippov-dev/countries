import { Country } from "@/types";

const NA = "N/A";

export const formatNumber = (num?: number): string => {
  if (!num) return NA;
  return new Intl.NumberFormat().format(num);
};

export const getLanguages = (country: Country): string => {
  if (!country.languages) return NA;
  return Object.values(country.languages).join(", ");
};

export const getCurrencies = (country: Country): string => {
  if (!country.currencies) return NA;
  return Object.values(country.currencies)
    .map((currency) => `${currency.name} (${currency.symbol})`)
    .join(", ");
};
