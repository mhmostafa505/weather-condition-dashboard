import { useEffect } from "react";
import toast from "react-hot-toast";
import { Box, Skeleton } from "@mui/material";
import LocationPinIcon from "@mui/icons-material/LocationPin";
import { useCurrentWeatherData } from "../hooks/useCurrentWeatherData";
import { useThreeHourlyForecast } from "../hooks/useThreeHourlyForecast";
import { getLocationDate } from "../utils/getLocationDate";
import { getDailyTemperatures } from "../utils/getDailyTemps";
import { imageUrl } from "../utils/chooseWeatherImage";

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
        width: "607px",
        minWidth: "607px",
        flex: "0 0 607px",
        boxSizing: "border-box",
        minHeight: "284px",
        bgcolor: "#E1E9EE",
        py: "20px",
        px: "24px",
        borderRadius: "24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Left Column */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        {/* Location */}
        <Skeleton variant="rounded" width={173} height={38} />

        {/* Date */}
        <Box>
          <Skeleton variant="text" width={150} height={48} />
          <Box sx={{ display: "flex", gap: 2 }}>
            <Skeleton variant="text" width={110} height={25} />
            <Skeleton variant="text" width={75} height={25} />
          </Box>
        </Box>

        {/* Temperature */}
        <Box>
          <Skeleton variant="text" width={150} height={60} />
          <Box sx={{ display: "flex", gap: 2 }}>
            <Skeleton variant="text" width={65} height={25} />
            <Skeleton variant="text" width={65} height={25} />
          </Box>
        </Box>
      </Box>

      {/* Right Column */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3.5,
        }}
      >
        {/* Weather Image */}
        <Skeleton variant="rounded" width={168} height={128} />

        {/* Weather Condition */}
        <Box>
          <Skeleton variant="text" width={140} height={42} />
          <Skeleton variant="text" width={120} height={25} />
        </Box>
      </Box>
    </Box>
  ) : !location || lat === null || lon === null ? (
    <Box
      component="section"
      sx={{
        width: "607px",
        minWidth: "607px",
        flex: "0 0 607px",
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
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "607px",
        minWidth: "607px",
        flex: "0 0 607px",
        boxSizing: "border-box",
        bgcolor: "#E1E9EE",
        py: "20px",
        px: "24px",
        borderRadius: "24px",
        boxShadow: "0px 4px 10px 0px rgba(0,0,0,0.15)",
      }}
    >
      <div className="flex flex-col items-start justify-center gap-4">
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
          <h2 className="font-medium text-[32px] text-[#003464]">
            {locationDate?.day}
          </h2>
          <div className="flex items-center gap-5 text-[#003464]">
            <p>
              {locationDate?.dateDay} {locationDate?.dateMonth},{" "}
              {locationDate?.dateYear}
            </p>
            <p>{locationDate?.time12}</p>
          </div>
        </div>

        {/* Temperature */}
        <div className="flex flex-col items-start justify-center gap-1">
          <h2 className="font-medium text-[40px] text-[#003464]">
            {currentWeatherData.main.temp} &deg;C
          </h2>
          <div className="flex items-center gap-5 text-[#003464]">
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
      <div className="flex flex-col items-start gap-7">
        <img
          src={imageUrl(currentWeatherData.weather[0].main)}
          alt={imageUrl(currentWeatherData.weather[0].main)}
          className="w-42 h-32"
        />
        <div>
          <h2 className="text-[32px] text-[#003464] mb-2">
            {currentWeatherData.weather[0].main}
          </h2>
          <h4 className="text-base text-[#003464]">
            Feels Like {currentWeatherData.main.feels_like}
          </h4>
        </div>
      </div>
    </Box>
  );
};

export default CurrentWeatherBox;
