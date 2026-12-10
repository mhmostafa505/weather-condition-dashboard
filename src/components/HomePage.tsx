import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Navbar from "./Navbar";
import CurrentWeatherBox from "./CurrentWeatherBox";
import Footer from "./Footer";
import { useReverseGeocoding } from "../hooks/useReverseGeocoding";
import { getUserLocation } from "../utils/getUserLocation";

const locations = ["San Francisco", "Tehran", "Berlin"];

const HomePage = () => {
  const [lat, setLat] = useState<number | null>(null);
  const [lon, setLon] = useState<number | null>(null);
  const [isGettingCoordinates, setIsGettingCoordinates] = useState(true);
  const [manualLocation, setManualLocation] = useState<string | null>(null);

  const {
    data: location,
    isLoading: isGeocodingLoading,
    isError: isGeocodingError,
  } = useReverseGeocoding(lat, lon);

  const userCity = location?.[0]?.name;

  const selectedLocation = manualLocation ?? userCity ?? "";

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const coordinates = await getUserLocation();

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
        onLocationChange={setManualLocation}
      />
      <main className="min-h-160.75 py-6 px-6">
        <CurrentWeatherBox
          location={selectedLocation}
          loading={isLoading}
          lat={lat}
          lon={lon}
        />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
