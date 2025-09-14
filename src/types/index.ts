import type { Vector3 } from "three";
export interface Country {
  name: {
    common: string;
    official: string;
  };
  capital?: string[];
  population?: number;
  area?: number;
  region?: string;
  languages?: Record<string, string>;
  currencies?: Record<string, { name: string; symbol: string }>;
  flags?: {
    png: string;
    svg: string;
    alt?: string;
  };
  latlng: [number, number];
  cca2?: string;
  cca3: string;
}

export interface CountryMixedPosition extends Country, GeoFeature {
  position: Vector3;
}

export interface GeoFeature {
  geoJson?: {
    type: "FeatureCollection";
    features: Array<{
      type: "Feature";
      properties: {
        name: string;
        cca3: string;
      };
      geometry: {
        type: "Polygon" | "MultiPolygon";
        coordinates: number[][][] | number[][][][];
      };
    }>;
  };
}

export interface CountryFilter {
  region?: string;
  populationMin?: number;
  populationMax?: number;
  areaMin?: number;
  areaMax?: number;
}

export interface GlobeState {
  selectedCountry: CountryMixedPosition | null;
  hoveredCountry: CountryMixedPosition | null;
  countries: CountryMixedPosition[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  filters: CountryFilter;
  theme: "light" | "dark";
}
