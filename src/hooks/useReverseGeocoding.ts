import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const getCoordinates = async (lat: number, lon: number) => {
  try {
    const response = await axios.get(
      "https://api.openweathermap.org/geo/1.0/reverse",
      {
        params: {
          lat,
          lon,
          limit: 1,
          appid: import.meta.env.VITE_OPEN_WEATHER_MAP_API_KEY,
        },
      },
    );
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const useReverseGeocoding = (lat: number | null, lon: number | null) => {
  return useQuery({
    queryKey: ["reverse-geocoding", lat, lon],
    queryFn: () => getCoordinates(lat!, lon!),
    enabled: lat !== null && lon !== null,
  });
};
