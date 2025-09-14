import { Country } from "@/types";

const GEOJSON_BASE_URL =
  "https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson";

export class GeoJSONService {
  private static geoJsonCache: any = null;

  static async getWorldGeoJSON(): Promise<any> {
    if (this.geoJsonCache) {
      return this.geoJsonCache;
    }

    try {
      const response = await fetch(GEOJSON_BASE_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const geoJson = await response.json();
      this.geoJsonCache = geoJson;
      return geoJson;
    } catch (error) {
      console.error("Failed to fetch GeoJSON data:", error);

      return {
        type: "FeatureCollection",
        features: [],
      };
    }
  }

  static async enrichCountriesWithGeoJSON(
    countries: Country[]
  ): Promise<Country[]> {
    try {
      const geoJson = await this.getWorldGeoJSON();

      return countries.map((country) => {
        const feature = geoJson.features.find((f: any) => {
          const props = f.properties;
          return (
            props.NAME === country.name.common ||
            props.ADMIN === country.name.common ||
            props.ISO_A3 === country.cca3 ||
            props.ISO_A2 === country.cca2 ||
            props.NAME?.toLowerCase().includes(
              country.name.common.toLowerCase()
            ) ||
            country.name.common
              .toLowerCase()
              .includes(props.NAME?.toLowerCase() || "")
          );
        });

        if (feature) {
          return {
            ...country,
            geoJson: {
              type: "FeatureCollection",
              features: [
                {
                  type: "Feature",
                  properties: {
                    name: country.name.common,
                    cca3: country.cca3,
                  },
                  geometry: feature.geometry,
                },
              ],
            },
          };
        }

        return country;
      });
    } catch (error) {
      console.error("Failed to enrich countries with GeoJSON:", error);
      return countries;
    }
  }

  static createFallbackGeoJSON(country: Country): any {
    if (!country.latlng) return null;

    const [lat, lng] = country.latlng;
    const radius = 0.1;
    const points = [];

    for (let i = 0; i < 32; i++) {
      const angle = (i / 32) * 2 * Math.PI;
      const pointLng = lng + radius * Math.cos(angle);
      const pointLat = lat + radius * Math.sin(angle);
      points.push([pointLng, pointLat]);
    }

    return {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: {
            name: country.name.common,
            cca3: country.cca3,
          },
          geometry: {
            type: "Polygon",
            coordinates: [[...points, points[0]]],
          },
        },
      ],
    };
  }
}
