import type { ThreeHourlyForecastItemType } from "../types/forecastTypes";

interface GetDailyTemperaturesPropsType {
  forecastList: ThreeHourlyForecastItemType[];
  timezoneOffset: number;
}

interface DailyTemperaturesType {
  minTemp: number | null;
  maxTemp: number | null;
}

export const getDailyTemperatures = ({
  forecastList,
  timezoneOffset,
}: GetDailyTemperaturesPropsType): DailyTemperaturesType => {
  // The offset is applied before building the YYYY-MM-DD key so an entry near
  // midnight belongs to the city's local day, not to UTC.
  const today = new Date(Date.now() + timezoneOffset * 1000)
    .toISOString()
    .split("T")[0];

  // Filter forecast entries belonging to today
  const todayForecasts = forecastList.filter((item) => {
    const forecastDate = new Date((item.dt + timezoneOffset) * 1000)
      .toISOString()
      .split("T")[0];

    return forecastDate === today;
  });

  // Extract temperatures
  const temperatures = todayForecasts.map((item) => item.main.temp);

  // Calculate daily minimum and maximum
  return {
    minTemp: temperatures.length ? Math.min(...temperatures) : null,
    maxTemp: temperatures.length ? Math.max(...temperatures) : null,
  };
};
