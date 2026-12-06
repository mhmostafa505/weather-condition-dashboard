import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

const NavbarSelectBox = () => {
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
      <InputLabel id="demo-simple-select-label">
        Search Your Location
      </InputLabel>

      <Select
        labelId="demo-simple-select-label"
        id="demo-simple-select"
        // value={location}
        // onChange={handleChange}
        label="Search Your Location"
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
        <MenuItem value={10}>San Francisco</MenuItem>
        <MenuItem value={20}>Tehran</MenuItem>
        <MenuItem value={30}>Thirty</MenuItem>
      </Select>
    </FormControl>
  );
};

export default NavbarSelectBox;
