import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { OPEN_WEATHER_API_KEY, OPEN_WEATHER_BASE_URL } from "../config/api";
import type { ThreeHourlyForecastResponseType } from "../types/forecastTypes";

const getThreeHourlyForecastData = async (
  lat: number,
  lon: number,
): Promise<ThreeHourlyForecastResponseType> => {
  const response = await axios.get<ThreeHourlyForecastResponseType>(
    `${OPEN_WEATHER_BASE_URL}/data/2.5/forecast`,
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
