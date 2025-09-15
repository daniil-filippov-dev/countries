"use client";

import React from "react";
import { GlobeScene } from "@/components/three/GlobeScene";
import { CountryPanel } from "@/components/CountryPanel/CountryPanel";
import { SearchAndFilter } from "@/components/SearchAndFilter/SearchAndFilter";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useGlobeApp } from "@/hooks/useGlobeApp";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Loader2 } from "lucide-react";

export default function HomePage() {
  const {
    countries,
    filteredCountries,
    selectedCountry,
    isLoading,
    error,
    filters,
    regions,
    theme,
    selectCountry,
    setSearchQuery,
    setFilters,
    resetFilters,
    toggleTheme,
  } = useGlobeApp();

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="flex flex-col items-center space-y-4 p-6">
            <AlertCircle className="h-12 w-12 text-destructive" />
            <h2 className="text-xl font-semibold">Error Loading Countries</h2>
            <p className="text-muted-foreground text-center">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
            >
              Retry
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors ${theme === "dark" ? "dark" : ""} bg-background`}
    >
      <main className="container mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-5rem)]">
          <div className="lg:col-span-1 space-y-4 overflow-y-auto scrollbar">
            <SearchAndFilter
              onSearchChange={setSearchQuery}
              filters={filters}
              onFiltersChange={setFilters}
              onReset={resetFilters}
              regions={regions}
              countries={countries}
              onSelect={selectCountry}
            />

            <CountryPanel country={selectedCountry} />
          </div>

          <div className="lg:col-span-3 relative">
            <div className="absolute z-10 border-b backdrop-blur w-full">
              <div className="container flex h-14 items-center justify-between w-full">
                <div className="flex items-center space-x-2">
                  <h1 className="text-xl font-bold text-primary">
                    Interactive Country Explorer
                  </h1>
                </div>
                <ThemeToggle theme={theme} onThemeChange={toggleTheme} />
              </div>
            </div>

            <Card className="h-full">
              <CardContent className="p-0 h-full">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        Loading countries...
                      </p>
                    </div>
                  </div>
                ) : (
                  <GlobeScene
                    countries={filteredCountries}
                    selectedCountry={selectedCountry}
                    onCountrySelect={selectCountry}
                    theme={theme}
                  />
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
