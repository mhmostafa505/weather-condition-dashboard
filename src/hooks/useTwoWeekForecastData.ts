import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { OPEN_METEO_BASE_URL } from "../config/api";
import type { TwoWeekForecastResponseType } from "../types/forecastTypes";

const getTwoWeekForecastData = async (lat: number, lon: number) => {
  const response = await axios.get<TwoWeekForecastResponseType>(
    `${OPEN_METEO_BASE_URL}/v1/forecast`,
    {
      params: {
        latitude: lat,
        longitude: lon,
        daily: [
          "weather_code",
          "temperature_2m_max",
          "temperature_2m_min",
          "temperature_2m_mean",
          "precipitation_probability_max",
          "sunrise",
          "sunset",
        ].join(","),
        forecast_days: 14,
        timezone: "auto",
      },
    },
  );
  return response.data;
};

export const useTwoWeekForecastData = (
  lat: number | null,
  lon: number | null,
) => {
  return useQuery({
    queryKey: ["two-week-forecast", lat, lon],
    queryFn: () => getTwoWeekForecastData(lat!, lon!),
    enabled: lat !== null && lon !== null,
  });
};
