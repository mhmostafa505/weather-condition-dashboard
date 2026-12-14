import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { OPEN_METEO_ARCHIVE_BASE_URL } from "../config/api";
import type { AvgDailyTempResponseType } from "../types/apiTypes";

const getAvgDailyTempData = async (lat: number, lon: number) => {
  const today = new Date();

  // The archive API publishes data with a few days of delay.
  const availableDate = new Date(today);
  availableDate.setDate(today.getDate() - 5);

  const endDate = availableDate.toISOString().split("T")[0];

  // Derive the start year from endDate, not from today. In the first days of
  // January this keeps start_date <= end_date instead of requesting the new
  // year against last year's end date.
  const startDate = `${endDate.slice(0, 4)}-01-01`;

  const response = await axios.get<AvgDailyTempResponseType>(
    `${OPEN_METEO_ARCHIVE_BASE_URL}/v1/archive`,
    {
      params: {
        latitude: lat,
        longitude: lon,
        start_date: startDate,
        end_date: endDate,
        daily: "temperature_2m_mean",
        timezone: "auto",
      },
    },
  );
  return response.data;
};

export const useAvgDailyTempData = (lat: number | null, lon: number | null) => {
  return useQuery({
    queryKey: ["average-Daily-temperature", lat, lon],
    queryFn: () => getAvgDailyTempData(lat!, lon!),
    enabled: lat !== null && lon !== null,
  });
};
