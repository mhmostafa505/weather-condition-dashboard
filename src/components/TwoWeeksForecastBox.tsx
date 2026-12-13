import { useEffect } from "react";
import toast from "react-hot-toast";
import { Box, Skeleton } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import TwoWeeksForecastCard from "./TwoWeeksForecastCard";
import { useTwoWeekForecastData } from "../hooks/useTwoWeekForecastData";

interface TwoWeeksForecastBoxPropsType {
  location: string;
  loading: boolean;
  lat: number | null;
  lon: number | null;
}

const TwoWeeksForecastBox = ({
  location,
  loading,
  lat,
  lon,
}: TwoWeeksForecastBoxPropsType) => {
  const {
    data: twoWeekForecastData,
    isLoading: twoWeekForecastLoading,
    isError: isTwoWeekForecastError,
  } = useTwoWeekForecastData(lat, lon);

  // Error Handling
  useEffect(() => {
    if (isTwoWeekForecastError) {
      toast.error(
        "Something went wrong while fetching last 2 weeks weather data!",
      );
    }
  }, [isTwoWeekForecastError]);

  return loading || twoWeekForecastLoading ? (
    // Skeleton Loading
    <Box
      sx={{
        width: "100%",
        minHeight: { xs: "300px", sm: "337px" },
        bgcolor: "background.default",
        py: { xs: "16px", sm: "24px" },
        px: { xs: "12px", sm: "28px" },
        borderRadius: "24px",
        boxShadow: "0px 4px 10px 0px rgba(0,0,0,0.15)",
      }}
    >
      {/* Title */}
      <Skeleton
        variant="text"
        width={220}
        height={36}
        sx={{ mb: { xs: 2, sm: 3 } }}
      />

      {/* Forecast Cards */}
      <Box
        sx={{
          display: "flex",
          gap: { xs: "10px", sm: "22px" },
          overflow: "hidden",
        }}
      >
        {Array.from({ length: 11 }).map((_, index) => (
          <Box
            key={index}
            sx={{
              minWidth: { xs: "90px", sm: "104px" },
              height: "221px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1,
              p: { xs: 1, sm: 1.5 },
              borderRadius: "16px",
              bgcolor: "customBackground.card",
            }}
          >
            {/* Day */}
            <Skeleton variant="text" width={55} height={24} />

            {/* Weather Icon */}
            <Skeleton variant="rounded" width={64} height={64} />

            {/* Weather Condition */}
            <Skeleton variant="text" width={65} height={20} />

            {/* Temperature */}
            <Skeleton variant="text" width={50} height={28} />
          </Box>
        ))}
      </Box>
    </Box>
  ) : !location || lat === null || lon === null ? (
    <Box
      component="section"
      sx={{
        width: "100%",
        minHeight: "281px",
        bgcolor: "background.default",
        py: "129px",
        px: "24px",
        borderRadius: "24px",
        textAlign: "center",
        boxShadow: "0px 4px 10px 0px rgba(0,0,0,0.15)",
      }}
    >
      You Haven't Selected Your Location!
    </Box>
  ) : !twoWeekForecastData ? (
    <Box
      component="section"
      sx={{
        width: "100%",
        minHeight: "281px",
        bgcolor: "background.default",
        py: "129px",
        px: "24px",
        borderRadius: "24px",
        textAlign: "center",
        boxShadow: "0px 4px 10px 0px rgba(0,0,0,0.15)",
      }}
    >
      Couldn't load weather data. Please try again.
    </Box>
  ) : (
    <Box
      component="section"
      sx={{
        width: "100%",
        minHeight: "281px",
        bgcolor: "background.default",
        py: "24px",
        px: "28px",
        borderRadius: "24px",
        boxShadow: "0px 4px 10px 0px rgba(0,0,0,0.15)",
      }}
    >
      <h3 className="font-bold text-xl sm:text-[24px] text-primary-text-light dark:text-primary-text-dark mb-5 sm:mb-8">
        2 weeks Forecast
      </h3>

      {/* Cards List */}
      <Swiper
        modules={[Navigation]}
        slidesPerView="auto"
        spaceBetween={12}
        breakpoints={{
          640: {
            spaceBetween: 22,
          },
        }}
        navigation
        className="forecast-swiper"
      >
        {twoWeekForecastData?.daily.time.map((date, index) => (
          <SwiperSlide key={date} style={{ width: "104px" }}>
            <TwoWeeksForecastCard
              key={date}
              date={date}
              index={index}
              weatherCode={twoWeekForecastData.daily.weather_code[index]}
              temperature={twoWeekForecastData.daily.temperature_2m_mean[index]}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default TwoWeeksForecastBox;
