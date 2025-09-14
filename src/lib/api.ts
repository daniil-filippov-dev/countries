import { Country } from "@/types";

const REST_COUNTRIES_API = "https://restcountries.com/v3.1";

const COUNTRY_FIELDS = [
  "name",
  "capital",
  "population",
  "area",
  "region",
  "cca3",
  "languages",
  "currencies",
  "flags",
  "latlng",
].join(",");

export class CountriesAPI {
  private static async fetchData<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${REST_COUNTRIES_API}${endpoint}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return data;
    } catch (error) {
      console.error("API Error:", error);
      throw new Error(
        `Failed to fetch data: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  }

  static async getAllCountries(): Promise<Country[]> {
    return this.fetchData<Country[]>(`/all?fields=${COUNTRY_FIELDS}`);
  }
}
