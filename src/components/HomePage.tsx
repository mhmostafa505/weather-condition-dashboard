import Navbar from "./Navbar";
import CurrentWeatherBox from "./CurrentWeatherBox";
import Footer from "./Footer";
import { useEffect, useState } from "react";
import { getUserLocation } from "../utils/getUserLocation";
import { useReverseGeocoding } from "../hooks/useReverseGeocoding";

const locations = ["San Francisco", "Tehran", "Berlin"];

const HomePage = () => {
  const [lat, setLat] = useState<number | null>(null);
  const [lon, setLon] = useState<number | null>(null);
  const [isGettingCoordinates, setIsGettingCoordinates] = useState(true);
  const [manualLocation, setManualLocation] = useState<string | null>(null);

  const { data: location, isLoading: isGeocodingLoading } = useReverseGeocoding(
    lat,
    lon,
  );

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
      <main className="min-h-160.75 py-6">
        <CurrentWeatherBox />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
