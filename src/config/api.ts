// Shared API configuration so base URLs and the key live in one place.
export const OPEN_WEATHER_API_KEY =
  import.meta.env.VITE_OPEN_WEATHER_MAP_API_KEY;

export const OPEN_WEATHER_BASE_URL = "https://api.openweathermap.org";
export const OPEN_METEO_BASE_URL = "https://api.open-meteo.com";
export const OPEN_METEO_ARCHIVE_BASE_URL =
  "https://archive-api.open-meteo.com";

if (!OPEN_WEATHER_API_KEY) {
  console.error(
    "Missing VITE_OPEN_WEATHER_MAP_API_KEY. Create a .env file (see .env.example).",
  );
}
