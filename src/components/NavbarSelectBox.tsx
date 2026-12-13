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
  return (
    <FormControl
      sx={{
        width: "min(295px, calc(100vw - 120px))",
        "& .MuiInputLabel-root": {
          top: "-7px",
        },
        "& .MuiInputLabel-shrink": {
          top: "0px",
        },
      }}
    >
      <InputLabel id="location-select-label">
        {loading ? "Loading..." : "Search Your Location"}
      </InputLabel>

      <Select
        labelId="location-select-label"
        id="location-select"
        value={location}
        disabled={loading}
        onChange={(e) => onLocationChange(e.target.value)}
        label={loading ? "Loading..." : "Search Your Location"}
        sx={{
          height: "40px",
          "& .MuiSelect-select": {
            display: "flex",
            alignItems: "center",
            padding: "0 14px",
          },
        }}
      >
        <MenuItem value="">
          <em>None</em>
        </MenuItem>

        {location && !locations.some((city) => city.name === location) && (
          <MenuItem value={location}>{location}</MenuItem>
        )}

        {locations.map((city) => (
          <MenuItem key={city.name} value={city.name}>
            {city.name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default NavbarSelectBox;
