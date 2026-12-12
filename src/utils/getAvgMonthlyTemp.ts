interface DailyWeatherDataType {
  time: string[];
  temperature_2m_mean: (number | null)[];
}

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const getAvgMonthlyTemp = (dailyData: DailyWeatherDataType) => {
  const monthlyData = months.map((month) => ({
    month,
    total: 0,
    count: 0,
  }));

  dailyData.time.forEach((date, index) => {
    const temperature = dailyData.temperature_2m_mean[index];

    if (temperature === null || temperature === undefined) return;

    const monthIndex = new Date(`${date}T00:00:00`).getMonth();

    monthlyData[monthIndex].total += temperature;
    monthlyData[monthIndex].count++;
  });

  return monthlyData.map(({ month, total, count }) => ({
    month,
    average: count > 0 ? Number((total / count).toFixed(1)) : null,
  }));
};
