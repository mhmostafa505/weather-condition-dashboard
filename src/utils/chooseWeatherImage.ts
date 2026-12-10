import clear from "../assets/img/clear.svg";
import cloudy from "../assets/img/cloudy.svg";
import rainy from "../assets/img/rainy.svg";
import thunderstorm from "../assets/img/thunderstorm.svg";
import drizzle from "../assets/img/drizzle.svg";
import snow from "../assets/img/snow.svg";

export const imageUrl = (weatherCondition: string) => {
  if (weatherCondition === "Clear") return clear;
  else if (weatherCondition === "Clouds") return cloudy;
  else if (weatherCondition === "Rain") return rainy;
  else if (weatherCondition === "Thunderstorm") return thunderstorm;
  else if (weatherCondition === "Drizzle") return drizzle;
  else if (weatherCondition === "Snow") return snow;
};
