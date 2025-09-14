import { useState, useEffect, useCallback, useMemo } from "react";
import { CountriesAPI } from "@/lib/api";
import { CountryFilter, CountryMixedPosition, GlobeState } from "@/types";
import { countryToVector3 } from "@/lib/coordinates";
import { GeoJSONService } from "@/lib/geojson";

export const useGlobeApp = () => {
  const [state, setState] = useState<GlobeState>({
    selectedCountry: null,
    hoveredCountry: null,
    countries: [],
    isLoading: true,
    error: null,
    searchQuery: "",
    filters: {},
    theme: "light",
  });

  useEffect(() => {
    const loadCountries = async () => {
      try {
        setState((prev) => ({ ...prev, isLoading: true, error: null }));

        const countries = await CountriesAPI.getAllCountries();

        const enrichedCountries =
          await GeoJSONService.enrichCountriesWithGeoJSON(countries);

        const countriesMixedPosition = enrichedCountries.map((c) => ({
          ...c,
          position: countryToVector3(c),
        }));

        setState((prev) => ({
          ...prev,
          countries: countriesMixedPosition,
          isLoading: false,
        }));
      } catch (error) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error:
            error instanceof Error ? error.message : "Failed to load countries",
        }));
      }
    };

    loadCountries();
  }, []);

  const filteredCountries = useMemo(() => {
    let filtered = state.countries;

    if (state.searchQuery.trim()) {
      const query = state.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (country) =>
          country.name.common.toLowerCase().includes(query) ||
          country.name.official.toLowerCase().includes(query)
      );
    }

    if (state.filters.region) {
      filtered = filtered.filter(
        (country) => country.region === state.filters.region
      );
    }

    if (state.filters.populationMin !== undefined) {
      filtered = filtered.filter(
        (country) =>
          country.population !== undefined &&
          country.population >= state.filters.populationMin!
      );
    }
    if (state.filters.populationMax !== undefined) {
      filtered = filtered.filter(
        (country) =>
          country.population !== undefined &&
          country.population <= state.filters.populationMax!
      );
    }

    if (state.filters.areaMin !== undefined) {
      filtered = filtered.filter(
        (country) =>
          country.area !== undefined && country.area >= state.filters.areaMin!
      );
    }
    if (state.filters.areaMax !== undefined) {
      filtered = filtered.filter(
        (country) =>
          country.area !== undefined && country.area <= state.filters.areaMax!
      );
    }

    return filtered;
  }, [state.countries, state.searchQuery, state.filters]);

  const regions: string[] = useMemo(() => {
    const set = new Set<string>();
    state.countries.forEach(
      (country) => country.region && set.add(country.region)
    );
    return Array.from(set).sort();
  }, [state.countries]);

  const selectCountry = useCallback((country: CountryMixedPosition | null) => {
    setState((prev) => ({ ...prev, selectedCountry: country }));
  }, []);

  const setSearchQuery = useCallback((query: string) => {
    setState((prev) => ({ ...prev, searchQuery: query }));
  }, []);

  const setFilters = useCallback((filters: CountryFilter) => {
    setState((prev) => ({ ...prev, filters }));
  }, []);

  const resetFilters = useCallback(() => {
    setState((prev) => ({
      ...prev,
      searchQuery: "",
      filters: {},
      selectedCountry: null,
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === "light" ? "dark" : "light",
    }));
  }, []);

  return {
    ...state,
    filteredCountries,
    regions,
    selectCountry,
    setSearchQuery,
    setFilters,
    resetFilters,
    toggleTheme,
  };
};
