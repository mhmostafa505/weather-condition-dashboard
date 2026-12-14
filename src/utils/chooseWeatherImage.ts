import clear from "../assets/img/clear.svg";
import cloudy from "../assets/img/cloudy.svg";
import rainy from "../assets/img/rainy.svg";
import thunderstorm from "../assets/img/thunderstorm.svg";
import drizzle from "../assets/img/drizzle.webp";
import snow from "../assets/img/snow.webp";
import atmosphere from "../assets/img/atmosphere.webp";

// OpenWeatherMap returns condition names ("Clear", "Rain", ...) while
// Open-Meteo returns WMO numeric codes, so both are handled below.
export const imageUrl = (weatherCondition: string | number) => {
  switch (weatherCondition) {
    // Clear sky
    case "Clear":
    case 0:
      return { name: "Clear", url: clear };

    // Mainly clear, partly cloudy, overcast
    case "Clouds":
    case 1:
    case 2:
    case 3:
      return { name: "Clouds", url: cloudy };

    // Fog
    case "Atmosphere":
    case 45:
    case 48:
      return { name: "Atmosphere", url: atmosphere };

    // Drizzle
    case "Drizzle":
    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return { name: "Drizzle", url: drizzle };

    // Rain
    case "Rain":
    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
    case 80:
    case 81:
    case 82:
      return { name: "Rain", url: rainy };

    // Snow
    case "Snow":
    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
      return { name: "Snow", url: snow };

    // Thunderstorm
    case "Thunderstorm":
    case 95:
    case 96:
    case 99:
      return { name: "Thunderstorm", url: thunderstorm };

    default:
      return { name: "Cloudy", url: cloudy };
  }
};
