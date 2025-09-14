import React, { useCallback, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, RotateCcw } from "lucide-react";
import { CountryFilter, CountryMixedPosition } from "@/types";
import { SearchCountries } from "./SearchCountries";
import { SelectRegion } from "./SelectRegion";

interface SearchAndFilterProps {
  onSearchChange: (query: string) => void;
  filters: CountryFilter;
  onFiltersChange: (filters: CountryFilter) => void;
  onReset: () => void;
  regions: string[];
  onSelect: (country: CountryMixedPosition | null) => void;
  countries: CountryMixedPosition[];
}

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  onSearchChange,
  filters,
  onFiltersChange,
  onReset,
  regions,
  onSelect,
  countries,
}) => {
  const handleRegionChange = useCallback((region: string) => {
    onFiltersChange({
      ...filters,
      region: region === "all" ? undefined : region,
    });
  }, []);

  const handlePopulationMinChange = useCallback((value: string) => {
    const num = parseInt(value) || undefined;
    onFiltersChange({
      ...filters,
      populationMin: num,
    });
  }, []);

  const handlePopulationMaxChange = useCallback((value: string) => {
    const num = parseInt(value) || undefined;
    onFiltersChange({
      ...filters,
      populationMax: num,
    });
  }, []);

  const handleAreaMinChange = useCallback((value: string) => {
    const num = parseInt(value) || undefined;
    onFiltersChange({
      ...filters,
      areaMin: num,
    });
  }, []);

  const handleAreaMaxChange = useCallback((value: string) => {
    const num = parseInt(value) || undefined;
    onFiltersChange({
      ...filters,
      areaMax: num,
    });
  }, []);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Search className="h-5 w-5" />
          Search & Filter
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <SearchCountries
          countries={countries}
          onSelect={onSelect}
          onSearchChange={onSearchChange}
        />

        <SelectRegion
          handleRegionChange={handleRegionChange}
          regions={regions}
        />

        <div className="space-y-2">
          <label className="text-sm font-medium">Population Range</label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              placeholder="Min population"
              type="number"
              value={filters.populationMin || ""}
              onChange={(e) => handlePopulationMinChange(e.target.value)}
            />
            <Input
              placeholder="Max population"
              type="number"
              value={filters.populationMax || ""}
              onChange={(e) => handlePopulationMaxChange(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Area Range (km²)</label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              placeholder="Min area"
              type="number"
              value={filters.areaMin || ""}
              onChange={(e) => handleAreaMinChange(e.target.value)}
            />
            <Input
              placeholder="Max area"
              type="number"
              value={filters.areaMax || ""}
              onChange={(e) => handleAreaMaxChange(e.target.value)}
            />
          </div>
        </div>

        <Button onClick={onReset} variant="outline" className="w-full">
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset Filters
        </Button>
      </CardContent>
    </Card>
  );
};
