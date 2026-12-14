import { useEffect } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { LineChart, LineElement } from "@mui/x-charts/LineChart";
import type { AnimatedLineProps } from "@mui/x-charts/LineChart";
import { Box, Skeleton } from "@mui/material";
import { useAvgDailyTempData } from "../hooks/useAvgDailyTempData";
import { getAvgMonthlyTemp } from "../utils/getAvgMonthlyTemp";
import { avgMonthlyTempResponsiveSx } from "../contents/avgMonthlyTempBoxContents";
import { getLocalizedMonth } from "../utils/getLocalizedMonths";
import type { HomeBoxesPropsType } from "../types/homeBoxesPropsType";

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
}: HomeBoxesPropsType) => {
  const {
    data: avgDailyTempData,
    isLoading: avgDailyTempLoading,
    isError: isAvgDailyTempError,
  } = useAvgDailyTempData(lat, lon);

  const { t, i18n } = useTranslation();

  const isRTL = i18n.resolvedLanguage === "fa";

  // Error Handling
  useEffect(() => {
    if (isAvgDailyTempError) {
      toast.error(t("errors.monthlyTemperature"), {
        id: "monthly-temperature-error",
      });
    }
  }, [isAvgDailyTempError, t]);

  const monthlyData = avgDailyTempData?.daily
    ? getAvgMonthlyTemp(avgDailyTempData.daily)
    : [];

  return loading || avgDailyTempLoading ? (
    // Skeleton Loading
    <Box
      sx={{
        ...avgMonthlyTempResponsiveSx,
        height: "281px",
        minHeight: "281px",
        maxHeight: "281px",
        bgcolor: "background.default",
        p: "16px",
        borderRadius: "24px",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0px 4px 10px 0px rgba(0,0,0,0.15)",
      }}
    >
      {/* Chart title */}
      <Skeleton variant="text" width={235} height={27} sx={{ mb: "44px" }} />

      {/* Chart area */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minHeight: 0,
        }}
      >
        {/* Y-axis labels and grid lines */}
        <Box
          sx={{
            display: "flex",
            flex: 1,
            gap: "22px",
          }}
        >
          <Box
            sx={{
              width: "45px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              pb: "4px",
            }}
          >
            {[1, 2, 3, 4].map((item) => (
              <Skeleton key={item} variant="text" width={35} height={15} />
            ))}
          </Box>

          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              pb: "4px",
            }}
          >
            {[1, 2, 3, 4].map((item) => (
              <Skeleton
                key={item}
                variant="rectangular"
                width="100%"
                height={1}
                animation="wave"
              />
            ))}
          </Box>
        </Box>

        {/* X-axis month labels */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            ml: "67px",
            mt: "12px",
          }}
        >
          {Array.from({ length: 12 }, (_, index) => (
            <Skeleton key={index} variant="text" width={25} height={15} />
          ))}
        </Box>
      </Box>
    </Box>
  ) : !location || lat === null || lon === null ? (
    <Box
      component="section"
      sx={{
        ...avgMonthlyTempResponsiveSx,
        height: "281px",
        minHeight: "281px",
        maxHeight: "281px",
        bgcolor: "background.default",
        py: "129px",
        px: "24px",
        borderRadius: "24px",
        textAlign: "center",
        boxShadow: "0px 4px 10px 0px rgba(0,0,0,0.15)",
      }}
    >
      {t("weather.noLocation")}
    </Box>
  ) : !avgDailyTempData ? (
    <Box
      component="section"
      sx={{
        ...avgMonthlyTempResponsiveSx,
        height: "281px",
        minHeight: "281px",
        maxHeight: "281px",
        bgcolor: "background.default",
        py: "129px",
        px: "24px",
        borderRadius: "24px",
        textAlign: "center",
        boxShadow: "0px 4px 10px 0px rgba(0,0,0,0.15)",
      }}
    >
      {t("errors.generic")}
    </Box>
  ) : (
    <Box
      component="section"
      sx={{
        ...avgMonthlyTempResponsiveSx,
        height: "281px",
        minHeight: "281px",
        maxHeight: "281px",
        bgcolor: "background.default",
        p: "16px",
        borderRadius: "24px",
        boxShadow: "0px 4px 10px 0px rgba(0,0,0,0.15)",
      }}
    >
      <h3 className="font-bold text-[18px] text-[#1B2767] dark:text-primary-text-dark mb-11">
        {t("weather.averageMonthlyTemperature")}
      </h3>

      <Box dir="ltr">
        <LineChart
          xAxis={[
            {
              data: monthlyData.map((item) =>
                getLocalizedMonth(item.month, i18n.resolvedLanguage ?? "en"),
              ),
              scaleType: "point",
              disableTicks: true,
              disableLine: true,
              offset: 15.5,
              tickLabelStyle: {
                fill: "var(--mui-palette-text-primary)",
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
                value === null ? t("weather.noData") : `${value}°C`,
            },
          ]}
          yAxis={[
            {
              position: isRTL ? "right" : "left",
              disableTicks: true,
              disableLine: true,
              offset: 22.5,
              tickLabelStyle: {
                fill: "var(--mui-palette-text-primary)",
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
            [`& .MuiChartsAxis-${isRTL ? "right" : "left"} .MuiChartsAxis-tickLabel`]:
              {
                transform: `translateX(${isRTL ? "-44.5px" : "-22.5px"})`,
              },
          }}
        >
          <defs>
            <linearGradient
              id="temperatureGradient"
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor="#4CDFE8" />
              <stop offset="100%" stopColor="#7947F7" />
            </linearGradient>
          </defs>
        </LineChart>
      </Box>
    </Box>
  );
};

export default AvgMonthlyTempBox;
