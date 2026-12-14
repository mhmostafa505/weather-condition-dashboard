import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { OPEN_WEATHER_API_KEY, OPEN_WEATHER_BASE_URL } from "../config/api";
import type { CurrentWeatherResponseType } from "../types/apiTypes";

const getCurrentWeatherData = async (lat: number, lon: number) => {
  const response = await axios.get<CurrentWeatherResponseType>(
    `${OPEN_WEATHER_BASE_URL}/data/2.5/weather`,
    {
      params: {
        lat,
        lon,
        units: "metric",
        appid: OPEN_WEATHER_API_KEY,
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
