import { useTranslation } from "react-i18next";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import type { LocationType } from "../types/locationsType";

interface NavbarSelectBoxPropsType {
  location: string;
  locations: LocationType[];
  loading: boolean;
  onLocationChange: (value: string) => void;
}

const NavbarSelectBox = ({
  location,
  locations,
  loading,
  onLocationChange,
}: NavbarSelectBoxPropsType) => {
  const { t, i18n } = useTranslation();

  const getLocationLabel = (name: string) => {
    return t(`navbar.${name}`, { defaultValue: name });
  };

  const isRTL = i18n.resolvedLanguage === "fa";
  const label = loading ? t("navbar.loading") : t("navbar.searchLocation");

  return (
    <FormControl
      variant="outlined"
      sx={{
        width: "min(295px, calc(100vw - 120px))",

        "& .MuiInputLabel-root": {
          top: "-7px",
          color: "text.primary",
        },

        "& .MuiInputLabel-shrink": {
          top: "0px",
          ...(isRTL && {
            paddingInlineStart: "6px",
            paddingInlineEnd: "6px",
          }),
        },
      }}
    >
      <InputLabel id="location-select-label">{label}</InputLabel>

      <Select
        labelId="location-select-label"
        id="location-select"
        value={location}
        disabled={loading}
        onChange={(e) => onLocationChange(e.target.value)}
        label={label}
        sx={{
          height: "40px",

          "& .MuiSelect-select": {
            display: "flex",
            alignItems: "center",
            padding: "0 14px",
          },
        }}
      >
        {location && !locations.some((city) => city.name === location) && (
          <MenuItem value={location}>{getLocationLabel(location)}</MenuItem>
        )}

        {locations.map((city) => (
          <MenuItem key={city.name} value={city.name}>
            {getLocationLabel(city.name)}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default NavbarSelectBox;
