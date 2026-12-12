import { useEffect } from "react";
import toast from "react-hot-toast";
import { LineChart, LineElement } from "@mui/x-charts/LineChart";
import type { AnimatedLineProps } from "@mui/x-charts/LineChart";
import { Box, Skeleton } from "@mui/material";
import { useAvgDailyTempData } from "../hooks/useAvgDailyTempData";
import { getAvgMonthlyTemp } from "../utils/getAvgMonthlyTemp";

interface AvgMonthlyTempBoxPropsType {
  location: string;
  loading: boolean;
  lat: number | null;
  lon: number | null;
}

const GradientLine = (props: AnimatedLineProps) => (
  <LineElement
    {...props}
    color={props.color ?? "#4CDFE8"}
    seriesId="temperature"
    gradientId="temperatureGradient"
  />
);

const AvgMonthlyTempBox = ({
  location,
  loading,
  lat,
  lon,
}: AvgMonthlyTempBoxPropsType) => {
  const {
    data: avgDailyTempData,
    isLoading: avgDailyTempLoading,
    isError: isAvgDailyTempError,
  } = useAvgDailyTempData(lat, lon);

  // Error Handling
  useEffect(() => {
    if (isAvgDailyTempError) {
      toast.error("Something went wrong while fetching monthly temperatures!");
    }
  }, [isAvgDailyTempError]);

  const monthlyData = avgDailyTempData?.daily
    ? getAvgMonthlyTemp(avgDailyTempData.daily)
    : [];

  return loading || avgDailyTempLoading ? (
    <Box
      sx={{
        width: "744",
        minWidth: "744",
        height: "281px",
        minHeight: "281px",
        maxHeight: "281px",
        flex: "0 0 744px",
        boxSizing: "border-box",
        bgcolor: "#E1E9EE",
        py: "20px",
        px: "24px",
        borderRadius: "24px",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <Skeleton variant="rounded" width={173} height={38} />
      <Skeleton variant="text" width="100%" height={300} />
    </Box>
  ) : !location || lat === null || lon === null ? (
    <Box
      component="section"
      sx={{
        width: "744",
        minWidth: "744",
        height: "281px",
        minHeight: "281px",
        maxHeight: "281px",
        flex: "0 0 744px",
        boxSizing: "border-box",
        bgcolor: "#E1E9EE",
        py: "20px",
        px: "24px",
        borderRadius: "24px",
        boxShadow: "0px 4px 10px 0px rgba(0,0,0,0.15)",
      }}
    >
      You Haven't Selected Your Location!
    </Box>
  ) : (
    <Box
      component="section"
      sx={{
        width: "744",
        minWidth: "744",
        height: "281px",
        minHeight: "281px",
        maxHeight: "281px",
        flex: "0 0 744px",
        boxSizing: "border-box",
        bgcolor: "#E1E9EE",
        p: "16px",
        borderRadius: "24px",
        boxShadow: "0px 4px 10px 0px rgba(0,0,0,0.15)",
      }}
    >
      <h3 className="font-bold text-[18px] text-[#1B2767] mb-11">
        Average Monthly Temperature
      </h3>
      <LineChart
        xAxis={[
          {
            data: monthlyData.map((item) => item.month),
            scaleType: "point",
            disableTicks: true,
            disableLine: true,
            offset: 15.5,
            tickLabelStyle: {
              fill: "#000000",
              fontSize: 12,
              fontWeight: 500,
            },
          },
        ]}
        series={[
          {
            id: "temperature",
            data: monthlyData.map((item) => item.average),
            showMark: false,
            curve: "linear",
            valueFormatter: (value) =>
              value === null ? "No data" : `${value}°C`,
          },
        ]}
        yAxis={[
          {
            disableTicks: true,
            disableLine: true,
            offset: 22.5,
            tickLabelStyle: {
              fill: "#000000",
              fontSize: 12,
              fontWeight: 500,
            },
            valueFormatter: (value: number) => `${value}°C`,
          },
        ]}
        height={180}
        grid={{ horizontal: true }}
        slots={{
          line: GradientLine,
        }}
        sx={{
          "& .MuiChartsGrid-line": {
            stroke: "#AFBCC4",
            strokeDasharray: "4 4",
            strokeWidth: 1,
          },
          "& .MuiLineElement-root": {
            strokeWidth: 3,
          },

          // Move month labels down
          "& .MuiChartsAxis-bottom .MuiChartsAxis-tickLabel": {
            transform: "translateY(15.5px)",
          },

          // Move temperature labels to the left
          "& .MuiChartsAxis-left .MuiChartsAxis-tickLabel": {
            transform: "translateX(-22.5px)",
          },
        }}
      >
        <defs>
          <linearGradient id="temperatureGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4CDFE8" />
            <stop offset="100%" stopColor="#7947F7" />
          </linearGradient>
        </defs>
      </LineChart>
    </Box>
  );
};

export default AvgMonthlyTempBox;
