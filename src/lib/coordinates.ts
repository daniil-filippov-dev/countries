import { Vector3 } from "three";
import { Country } from "@/types";

/**
 * Validates if a country has valid lat/lng coordinates
 */
export const hasValidCoordinates = (country: Country): boolean => {
  return !!(
    country.latlng &&
    Array.isArray(country.latlng) &&
    country.latlng.length === 2 &&
    typeof country.latlng[0] === "number" &&
    typeof country.latlng[1] === "number" &&
    !isNaN(country.latlng[0]) &&
    !isNaN(country.latlng[1])
  );
};

/**
 * Converts lat/lng coordinates to 3D position on a sphere
 * @param lat Latitude (-90 to 90)
 * @param lng Longitude (-180 to 180)
 * @param radius Sphere radius (default: 1.02)
 * @returns Vector3 position on sphere
 */
export const latLngToVector3 = (
  lat: number,
  lng: number,
  radius: number = 1.02
): Vector3 => {
  const clampedLat = Math.max(-90, Math.min(90, lat));

  const normalizedLng = ((lng % 360) + 360) % 360;
  const clampedLng = normalizedLng > 180 ? normalizedLng - 360 : normalizedLng;

  const phi = (90 - clampedLat) * (Math.PI / 180);
  const theta = (clampedLng + 180) * (Math.PI / 180);

  return new Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
};

/**
 * Safely converts country coordinates to 3D position
 * @param country Country object
 * @param radius Sphere radius (default: 1.02)
 * @returns Vector3 position or null if invalid
 */
export const countryToVector3 = (
  country: Country,
  radius: number = 1.02
): Vector3 => {
  if (!hasValidCoordinates(country)) {
    return new Vector3();
  }

  const [lat, lng] = country.latlng!;
  return latLngToVector3(lat, lng, radius);
};
