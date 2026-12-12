import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Navbar from "./Navbar";
import CurrentWeatherBox from "./CurrentWeatherBox";
import AvgMonthlyTempBox from "./AvgMonthlyTempBox";
import Footer from "./Footer";
import { useReverseGeocoding } from "../hooks/useReverseGeocoding";
import { getUserLocation } from "../utils/getUserLocation";
import { locations } from "../contents/location";

const HomePage = () => {
  const [lat, setLat] = useState<number | null>(null);
  const [lon, setLon] = useState<number | null>(null);
  const [isGettingCoordinates, setIsGettingCoordinates] = useState(true);
  const [manualLocation, setManualLocation] = useState<string | null>(null);
  const [userCoordinates, setUserCoordinates] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const {
    data: location,
    isLoading: isGeocodingLoading,
    isError: isGeocodingError,
  } = useReverseGeocoding(lat, lon);

  const handleLocationChange = (value: string) => {
    // Return to user's location
    if (!value) {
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

    setManualLocation(selectedCity.name);
    setLat(selectedCity.lat);
    setLon(selectedCity.lon);
  };

  const userCity = location?.[0]?.name;

  const selectedLocation = manualLocation ?? userCity ?? "";

  useEffect(() => {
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
  }, []);

  // Error Handling
  useEffect(() => {
    if (isGeocodingError) {
      toast.error("Something went wrong while getting your location!");
    }
  }, [isGeocodingError]);

  const isLoading =
    isGettingCoordinates ||
    (lat !== null && lon !== null && isGeocodingLoading);

  return (
    <div>
      <Navbar
        location={selectedLocation}
        locations={locations}
        loading={isLoading}
        onLocationChange={handleLocationChange}
      />
      <main className="min-h-160.75 py-6 px-6">
        <div className="flex justify-center items-start gap-10.25 w-full">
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
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
