import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Box,
  Button,
  Divider,
  ListItemButton,
  ListItemText,
  Popover,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";

const NavbarSetting = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [mode, setMode] = useState("Light");
  const [language, setLanguage] = useState("EN");

  const navigate = useNavigate();

  const open = Boolean(anchorEl);
  const id = open ? "settings-popover" : undefined;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button
        aria-describedby={id}
        variant="outlined"
        onClick={handleClick}
        sx={{
          width: "40px",
          height: "40px",
          minWidth: 0,
          color: open ? "#009CD8" : "#BBC1C4",
          bgcolor: open ? "#CFEDFA" : "transparent",
          borderColor: open ? "#009CD8" : "#BBC1C4",
          padding: 0,
          borderRadius: "8px",
          ":hover": {
            color: "#009CD8",
            bgcolor: "#CFEDFA",
            borderColor: "#009CD8",
          },
        }}
      >
        <SettingsIcon />
      </Button>

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        slotProps={{
          paper: {
            sx: {
              mt: 1,
              width: "220px",
              borderRadius: "8px",
            },
          },
        }}
        sx={{
          "& .MuiPopover-paper": {
            marginLeft: "-10px",
          },
        }}
      >
        <Box sx={{ px: 2, py: 1.5, borderRadius: "8px" }}>
          {/* Theme section */}
          <Typography sx={{ mb: "6px" }}>Mode</Typography>

          <ToggleButtonGroup
            value={mode}
            exclusive
            fullWidth
            onChange={(_, value) => value && setMode(value)}
            size="small"
          >
            {/* Light Mode Button */}
            <ToggleButton
              value="Light"
              sx={{
                textTransform: "none",
                fontWeight: 400,
                fontSize: "14px",
                transition: "all 0.2s ease-in-out",

                "&.Mui-selected": {
                  bgcolor: "transparent",
                  color: "#2196F3",
                  borderColor: "#2196F3",
                },

                "&.Mui-selected:hover": {
                  backgroundColor: "#CFEDFA",
                },
              }}
            >
              <LightModeOutlinedIcon
                sx={{
                  fontSize: "16px",
                  mr: 1,
                }}
              />{" "}
              Light
            </ToggleButton>

            {/* Dark Mode Button */}
            <ToggleButton
              value="Dark"
              sx={{
                textTransform: "none",
                fontWeight: 400,
                fontSize: "14px",
                transition: "all 0.2s ease-in-out",

                "&.Mui-selected": {
                  bgcolor: "transparent",
                  color: "#2196F3",
                  borderColor: "#2196F3",
                },

                "&.Mui-selected:hover": {
                  backgroundColor: "#CFEDFA",
                },
              }}
            >
              <DarkModeOutlinedIcon
                sx={{
                  fontSize: "16px",
                  mr: 1,
                }}
              />
              Dark
            </ToggleButton>
          </ToggleButtonGroup>

          <Divider sx={{ my: 1.5 }} />

          {/* Language section */}
          <Typography sx={{ mb: "6px", mt: "14px" }}>Language</Typography>

          <ToggleButtonGroup
            value={language}
            exclusive
            fullWidth
            onChange={(_, value) => value && setLanguage(value)}
            size="small"
          >
            {/* English Language Button */}
            <ToggleButton
              value="EN"
              sx={{
                textTransform: "none",
                fontWeight: 400,
                fontSize: "14px",
                transition: "all 0.2s ease-in-out",

                "&.Mui-selected": {
                  bgcolor: "transparent",
                  color: "#2196F3",
                  borderColor: "#2196F3",
                },

                "&.Mui-selected:hover": {
                  backgroundColor: "#CFEDFA",
                },
              }}
            >
              En
            </ToggleButton>

            {/* Farsi Language Button */}
            <ToggleButton
              value="FA"
              sx={{
                textTransform: "none",
                fontWeight: 400,
                fontSize: "14px",
                transition: "all 0.2s ease-in-out",

                "&.Mui-selected": {
                  bgcolor: "transparent",
                  color: "#2196F3",
                  borderColor: "#2196F3",
                },

                "&.Mui-selected:hover": {
                  backgroundColor: "#CFEDFA",
                },
              }}
            >
              Fa
            </ToggleButton>
          </ToggleButtonGroup>

          <Divider sx={{ my: 1.5 }} />

          {/* Logout section */}
          <ListItemButton
            onClick={() => {
              handleClose();
              // Your logout function here
              navigate("/login");
            }}
            sx={{
              px: 0,
              py: 0,
              pt: "6px",
              pl: "3px",
              minHeight: 0,
              transition: "color 0.2s ease",

              "&:hover": {
                color: "#f44336",
                backgroundColor: "transparent",
              },
            }}
          >
            <LogoutOutlinedIcon sx={{ mr: "6px", fontSize: 20 }} />

            <ListItemText primary="Exit" />
          </ListItemButton>
        </Box>
      </Popover>
    </>
  );
};

export default NavbarSetting;
