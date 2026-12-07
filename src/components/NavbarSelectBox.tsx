import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

interface NavbarSelectBoxPropsType {
  location: string;
  locations: string[];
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
        width: "295px",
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

        {location && !locations.includes(location) && (
          <MenuItem value={location}>{location}</MenuItem>
        )}

        {locations.map((city) => (
          <MenuItem key={city} value={city}>
            {city}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default NavbarSelectBox;
