import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { OPEN_WEATHER_API_KEY, OPEN_WEATHER_BASE_URL } from "../config/api";
import type { ReverseGeocodingResponseType } from "../types/apiTypes";

const getCoordinates = async (lat: number, lon: number) => {
  const response = await axios.get<ReverseGeocodingResponseType>(
    `${OPEN_WEATHER_BASE_URL}/geo/1.0/reverse`,
    {
      params: {
        lat,
        lon,
        limit: 1,
        appid: OPEN_WEATHER_API_KEY,
      },
    },
  );
  return response.data;
};

export const useReverseGeocoding = (lat: number | null, lon: number | null) => {
  return useQuery({
    queryKey: ["reverse-geocoding", lat, lon],
    queryFn: () => getCoordinates(lat!, lon!),
    enabled: lat !== null && lon !== null,
  });
};
