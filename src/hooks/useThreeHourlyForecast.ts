import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { ThreeHourlyForecastResponseType } from "../types/forecastTypes";

const getThreeHourlyForecastData = async (
  lat: number,
  lon: number,
): Promise<ThreeHourlyForecastResponseType> => {
  const response = await axios.get(
    "https://api.openweathermap.org/data/2.5/forecast",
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

export const useThreeHourlyForecast = (
  lat: number | null,
  lon: number | null,
) => {
  return useQuery<ThreeHourlyForecastResponseType>({
    queryKey: ["three-hourly-forecast", lat, lon],
    queryFn: () => getThreeHourlyForecastData(lat!, lon!),
    enabled: lat !== null && lon !== null,
  });
};
