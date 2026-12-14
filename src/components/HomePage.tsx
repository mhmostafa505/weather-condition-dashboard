import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import Navbar from "./Navbar";
import CurrentWeatherBox from "./CurrentWeatherBox";
import AvgMonthlyTempBox from "./AvgMonthlyTempBox";
import TwoWeeksForecastBox from "./TwoWeeksForecastBox";
import Footer from "./Footer";
import { useAuth } from "../context/useAuth";
import { useReverseGeocoding } from "../hooks/useReverseGeocoding";
import { updateUserPreferences } from "../utils/userPreferences";
import { getUserLocation } from "../utils/getUserLocation";
import { locations } from "../contents/location";
import { STORAGE_KEYS } from "../utils/storageKeys";
import { safeGetItem, safeRemoveItem, safeSetItem } from "../utils/storage";

const HomePage = () => {
  const { userName } = useAuth();
  const { t } = useTranslation();

  const savedCity = locations.find(
    (city) => city.name === safeGetItem(STORAGE_KEYS.selectedLocation),
  );

  const [lat, setLat] = useState<number | null>(savedCity?.lat ?? null);
  const [lon, setLon] = useState<number | null>(savedCity?.lon ?? null);
  const [isGettingCoordinates, setIsGettingCoordinates] = useState(!savedCity);
  const [manualLocation, setManualLocation] = useState<string | null>(() =>
    safeGetItem(STORAGE_KEYS.selectedLocation),
  );
  const [userCoordinates, setUserCoordinates] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  // A manually selected city already knows its name, so reverse geocoding is
  // only needed for coordinates coming from the browser.
  const {
    data: location,
    isLoading: isGeocodingLoading,
    isError: isGeocodingError,
  } = useReverseGeocoding(
    manualLocation ? null : lat,
    manualLocation ? null : lon,
  );

  // Choose Location
  const handleLocationChange = (value: string) => {
    // Return to user's location
    if (!value) {
      safeRemoveItem(STORAGE_KEYS.selectedLocation);

      if (userName) {
        updateUserPreferences(userName, { location: "" });
      }

      setManualLocation(null);

      if (userCoordinates) {
        setLat(userCoordinates.latitude);
        setLon(userCoordinates.longitude);
      } else {
        setLat(null);
        setLon(null);
      }

      return;
    }

    // Find selected city
    const selectedCity = locations.find((city) => city.name === value);

    if (!selectedCity) return;

    safeSetItem(STORAGE_KEYS.selectedLocation, selectedCity.name);

    if (userName) {
      updateUserPreferences(userName, { location: selectedCity.name });
    }

    setManualLocation(selectedCity.name);
    setLat(selectedCity.lat);
    setLon(selectedCity.lon);
  };

  const userCity = location?.[0]?.name;

  // Precedence: explicit user choice, then the reverse-geocoded city name.
  const selectedLocation = manualLocation ?? userCity ?? "";

  useEffect(() => {
    if (savedCity) return;

    const fetchLocation = async () => {
      try {
        const coordinates = await getUserLocation();

        setUserCoordinates(coordinates);

        setLat(coordinates.latitude);
        setLon(coordinates.longitude);
      } catch (error) {
        console.error("Could not get user location:", error);
      } finally {
        setIsGettingCoordinates(false);
      }
    };

    fetchLocation();
  }, [savedCity]);

  // Error Handling
  useEffect(() => {
    if (isGeocodingError) {
      toast.error(t("errors.location"));
    }
  }, [isGeocodingError, t]);

  const isLoading =
    isGettingCoordinates ||
    (lat !== null && lon !== null && isGeocodingLoading);

  return (
    <div className="w-full min-h-screen bg-primary-bg-light dark:bg-primary-bg-dark">
      <Navbar
        location={selectedLocation}
        locations={locations}
        loading={isLoading}
        onLocationChange={handleLocationChange}
      />
      <main className="w-full min-h-160.75 pt-6 pb-24 px-6">
        {/* Main Weather Dashboard */}
        <div className="flex flex-wrap justify-center items-start gap-8 min-[1288]:gap-10.25 w-full mb-6">
          <CurrentWeatherBox
            location={selectedLocation}
            loading={isLoading}
            lat={lat}
            lon={lon}
          />
          <AvgMonthlyTempBox
            location={selectedLocation}
            loading={isLoading}
            lat={lat}
            lon={lon}
          />
        </div>

        {/* Two Weeks Forecast */}
        <div className="w-full px-10 max-[1440px]:px-0">
          <TwoWeeksForecastBox
            location={selectedLocation}
            loading={isLoading}
            lat={lat}
            lon={lon}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
