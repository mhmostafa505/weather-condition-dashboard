export interface WeatherConditionType {
  id: number;
  main: string;
  description: string;
  icon: string;
}

// Response of GET https://api.openweathermap.org/data/2.5/weather
export interface CurrentWeatherResponseType {
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  weather: WeatherConditionType[];
  timezone: number;
  name: string;
  dt: number;
}

// Response of GET https://api.openweathermap.org/geo/1.0/reverse
export interface ReverseGeocodingItemType {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
}

export type ReverseGeocodingResponseType = ReverseGeocodingItemType[];

// Response of the Open-Meteo archive endpoint
export interface AvgDailyTempResponseType {
  daily: {
    time: string[];
    temperature_2m_mean: (number | null)[];
  };
}
