import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const getCurrentWeatherData = async (lat: number, lon: number) => {
  const response = await axios.get(
    "https://api.openweathermap.org/data/2.5/weather",
    {
      params: {
        lat,
        lon,
        units: "metric",
        appid: import.meta.env.VITE_OPEN_WEATHER_MAP_API_KEY,
      },
    },
  );
  return response.data;
};

export const useCurrentWeatherData = (
  lat: number | null,
  lon: number | null,
) => {
  return useQuery({
    queryKey: ["current-weather-data", lat, lon],
    queryFn: () => getCurrentWeatherData(lat!, lon!),
    enabled: lat !== null && lon !== null,
  });
};
