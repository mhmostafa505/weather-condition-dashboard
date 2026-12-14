import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import { imageUrl } from "../utils/chooseWeatherImage";

interface TwoWeeksForecastCardPropsType {
  date: string;
  weatherCode: number;
  temperature: number;
  index: number;
}

const TwoWeeksForecastCard = ({
  date,
  weatherCode,
  temperature,
  index,
}: TwoWeeksForecastCardPropsType) => {
  const { name: imageAlt, url } = imageUrl(weatherCode);

  const { t, i18n } = useTranslation();

  const isRTL = i18n.resolvedLanguage === "fa";
  const locale = isRTL ? "fa-IR-u-ca-persian-nu-latn" : "en-US";

  const formattedDate =
    index === 0
      ? t("weather.today")
      : new Intl.DateTimeFormat(locale, {
          weekday: isRTL ? "long" : "short",
        }).format(new Date(`${date}T00:00:00`));

  return (
    <Box
      component="div"
      sx={{
        width: "104px",
        maxWidth: "104px",
        flex: "0 0 104px",
        boxSizing: "border-box",
        bgcolor: "customBackground.card",
        py: { xs: "16px", sm: "22px" },
        px: { xs: "12px", sm: "16px" },
        borderRadius: "24px",
      }}
    >
      {/* Date */}
      <h4 className="font-medium text-sm text-primary-text-light dark:text-primary-text-dark text-center mb-4">
        {formattedDate}
      </h4>

      <div className="w-15 h-0.5 bg-[linear-gradient(to_right,#36363600,#7E7E7E,#36363600)] mx-auto mb-5 sm:mb-7"></div>

      {/* Weather Condition */}
      <img
        src={url}
        alt={imageAlt}
        className="w-17.25 h-12.75 object-contain mx-auto mb-6 sm:mb-8"
      />

      <h4
        dir="ltr"
        className="flex items-center justify-center gap-1 font-medium text-lg text-primary-text-light dark:text-primary-text-dark text-center"
      >
        <span>{Math.round(temperature)}</span>
        <span>&deg;C</span>
      </h4>
    </Box>
  );
};

export default TwoWeeksForecastCard;
