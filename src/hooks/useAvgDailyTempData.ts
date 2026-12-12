import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const getAvgDailyTempData = async (lat: number, lon: number) => {
  const today = new Date();
  const currentYear = today.getFullYear();

  const availableDate = new Date(today);
  availableDate.setDate(today.getDate() - 5);

  const endDate = availableDate.toISOString().split("T")[0];

  const response = await axios.get(
    "https://archive-api.open-meteo.com/v1/archive",
    {
      params: {
        latitude: lat,
        longitude: lon,
        start_date: `${currentYear}-01-01`,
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
