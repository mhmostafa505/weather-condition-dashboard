import { useEffect } from "react";
import toast from "react-hot-toast";
import { Box, Skeleton } from "@mui/material";
import LocationPinIcon from "@mui/icons-material/LocationPin";
import { useCurrentWeatherData } from "../hooks/useCurrentWeatherData";
import { useThreeHourlyForecast } from "../hooks/useThreeHourlyForecast";
import { getLocationDate } from "../utils/getLocationDate";
import { getDailyTemperatures } from "../utils/getDailyTemps";
import { imageUrl } from "../utils/chooseWeatherImage";
import { currentWeatherResponsiveSx } from "../contents/currentWeatherBoxContents";

interface CurrentWeatherBoxPropsType {
  location: string;
  loading: boolean;
  lat: number | null;
  lon: number | null;
}

const CurrentWeatherBox = ({
  location,
  loading,
  lat,
  lon,
}: CurrentWeatherBoxPropsType) => {
  const {
    data: currentWeatherData,
    isLoading: currentWeatherDataLoading,
    isError: isCurrentWeatherError,
  } = useCurrentWeatherData(lat, lon);
  const {
    data: threeHourlyForecastData,
    isLoading: threeHourlyForecastDataLoading,
    isError: isThreeHourlyForecastError,
  } = useThreeHourlyForecast(lat, lon);

  // Weather Condition Image
  const weatherCondition = currentWeatherData?.weather?.[0]?.main ?? "Clouds";

  const { name: imageAlt, url } = imageUrl(weatherCondition);

  const timezoneOffset = currentWeatherData?.timezone;

  const locationDate =
    timezoneOffset !== undefined ? getLocationDate({ timezoneOffset }) : null;

  const { minTemp, maxTemp } =
    threeHourlyForecastData && timezoneOffset !== undefined
      ? getDailyTemperatures({
          forecastList: threeHourlyForecastData.list,
          timezoneOffset,
        })
      : { minTemp: null, maxTemp: null };

  // Error Handling
  useEffect(() => {
    if (isCurrentWeatherError || isThreeHourlyForecastError) {
      toast.error("Something went wrong while fetching weather data!");
    }
  }, [isCurrentWeatherError, isThreeHourlyForecastError]);

  return loading ||
    currentWeatherDataLoading ||
    threeHourlyForecastDataLoading ? (
    // Skeleton Loading
    <Box
      sx={{
        ...currentWeatherResponsiveSx,
        minHeight: { xs: "281px", sm: "284px" },
        bgcolor: "background.default",
        py: { xs: "16px", sm: "20px" },
        px: { xs: "16px", sm: "24px" },
        borderRadius: "24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: { xs: "8px", sm: "16px" },
      }}
    >
      {/* Left Column */}
      <Box
        sx={{
          display: "flex",
          flex: 1,
          minWidth: 0,
          flexDirection: "column",
          gap: { xs: 3, sm: 2 },
        }}
      >
        {/* Location */}
        <Skeleton
          variant="rounded"
          width={173}
          height={38}
          sx={{ maxWidth: "100%" }}
        />

        {/* Date */}
        <Box>
          <Skeleton
            variant="text"
            width={150}
            height={48}
            sx={{ maxWidth: "100%" }}
          />
          <Box
            sx={{ display: "flex", gap: { xs: 1, sm: 2 }, flexWrap: "wrap" }}
          >
            <Skeleton variant="text" width={110} height={25} />
            <Skeleton variant="text" width={75} height={25} />
          </Box>
        </Box>

        {/* Temperature */}
        <Box>
          <Skeleton
            variant="text"
            width={150}
            height={60}
            sx={{ maxWidth: "100%" }}
          />
          <Box
            sx={{ display: "flex", gap: { xs: 1, sm: 2 }, flexWrap: "wrap" }}
          >
            <Skeleton variant="text" width={65} height={25} />
            <Skeleton variant="text" width={65} height={25} />
          </Box>
        </Box>
      </Box>

      {/* Right Column */}
      <Box
        sx={{
          display: "flex",
          flexShrink: 0,
          flexDirection: "column",
          alignItems: { xs: "flex-end", sm: "flex-start" },
          gap: { xs: 1.5, sm: 3.5 },
        }}
      >
        {/* Weather Image */}
        <Skeleton
          variant="rounded"
          sx={{
            width: { xs: "116px", sm: "168px" },
            height: { xs: "116px", sm: "128px" },
          }}
        />

        {/* Weather Condition */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "flex-end", sm: "flex-start" },
          }}
        >
          <Skeleton
            variant="text"
            width={140}
            height={42}
            sx={{ maxWidth: "100%" }}
          />
          <Skeleton variant="text" width={120} height={25} />
        </Box>
      </Box>
    </Box>
  ) : !location || lat === null || lon === null ? (
    <Box
      component="section"
      sx={{
        ...currentWeatherResponsiveSx,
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
  ) : !currentWeatherData ? (
    <Box
      component="section"
      sx={{
        ...currentWeatherResponsiveSx,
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
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        ...currentWeatherResponsiveSx,
        minHeight: "281px",
        bgcolor: "background.default",
        py: { xs: "16px", sm: "20px" },
        px: { xs: "16px", sm: "24px" },
        borderRadius: "24px",
        boxShadow: "0px 4px 10px 0px rgba(0,0,0,0.15)",
        flexWrap: {
          xs: "nowrap",
          sm: "nowrap",
        },
        gap: { xs: "8px", sm: "16px" },
      }}
    >
      <div className="flex flex-1 flex-col items-start justify-center gap-8 sm:gap-4 min-w-0">
        {/* Location */}
        <Box
          component="div"
          sx={{
            bgcolor: "#CDD9E0",
            color: "#3D4852",
            fontSize: "16px",
            minWidth: "173px",
            py: "10px",
            px: "13px",
            borderRadius: "50px",
          }}
        >
          <LocationPinIcon className="mr-2" />
          {location}
        </Box>

        {/* Date */}
        <div className="flex flex-col items-start justify-center gap-1">
          <h2 className="font-medium text-2xl sm:text-[32px] text-primary-text-light dark:text-primary-text-dark">
            {locationDate?.day}
          </h2>
          <div className="flex items-center gap-5 text-primary-text-light dark:text-primary-text-dark">
            <p className="text-sm sm:text-base">
              {locationDate?.dateDay} {locationDate?.dateMonth},{" "}
              {locationDate?.dateYear}
            </p>
            <p className="text-sm sm:text-base">{locationDate?.time12}</p>
          </div>
        </div>

        {/* Temperature */}
        <div className="flex flex-col items-start justify-center gap-1">
          <h2 className="font-medium text-3xl sm:text-[40px] text-primary-text-light dark:text-primary-text-dark">
            {currentWeatherData.main.temp} &deg;C
          </h2>
          <div className="flex items-center gap-5 text-primary-text-light dark:text-primary-text-dark text-sm sm:text-base">
            {/* Max Temp */}
            {maxTemp !== null ? (
              <p>High: {maxTemp.toFixed(1)}</p>
            ) : (
              <p>High: {currentWeatherData.main.temp_max}</p>
            )}

            {/* Min Temp */}
            {minTemp !== null ? (
              <p>Low: {minTemp.toFixed(1)}</p>
            ) : (
              <p>Low: {currentWeatherData.main.temp_min}</p>
            )}
          </div>
        </div>
      </div>

      {/* Weather Condition */}
      <div className="flex shrink-0 flex-col items-end sm:items-start gap-3 sm:gap-7">
        <img
          src={url}
          alt={imageAlt}
          className="w-29 h-39 object-contain sm:w-42 sm:h-32"
        />
        <div>
          <h2 className="text-xl sm:text-[32px] text-primary-text-light dark:text-primary-text-dark mb-2 text-center sm:text-start">
            {currentWeatherData.weather[0].main}
          </h2>
          <h4 className="text-sm sm:text-base text-primary-text-light dark:text-primary-text-dark">
            Feels Like {currentWeatherData.main.feels_like}
          </h4>
        </div>
      </div>
    </Box>
  );
};

export default CurrentWeatherBox;
