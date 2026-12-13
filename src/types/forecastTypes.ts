export interface ThreeHourlyForecastItemType {
  dt: number;
  dt_txt: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  weather: {
    id: number;
    main: string;
    description: string;
    icon: string;
  }[];
}

export interface ThreeHourlyForecastResponseType {
  list: ThreeHourlyForecastItemType[];
  city: {
    id: number;
    name: string;
    country: string;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
  cnt: number;
}

export interface TwoWeekForecastResponseType {
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    temperature_2m_mean: number[];
    precipitation_probability_max: number[];
    sunrise: string[];
    sunset: string[];
  };
}
