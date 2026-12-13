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
import { useColorScheme } from "@mui/material/styles";
import SettingsIcon from "@mui/icons-material/Settings";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";

const NavbarSetting = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const { mode, setMode } = useColorScheme();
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
        sx={(theme) => ({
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

          ...theme.applyStyles("dark", {
            color: open ? "#4CC9F0" : "#A0B4C2",
            bgcolor: "transparent",
            borderColor: open ? "#4CC9F0" : "#526B7C",

            ":hover": {
              color: "#4CC9F0",
              bgcolor: "transparent",
              borderColor: "#4CC9F0",
            },
          }),
        })}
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

          {mode && (
            <ToggleButtonGroup
              value={mode}
              exclusive
              fullWidth
              onChange={(_, value) => value && setMode(value)}
              size="small"
            >
              {/* Light Mode Button */}
              <ToggleButton
                value="light"
                sx={{
                  textTransform: "none",
                  fontWeight: 400,
                  fontSize: "14px",
                  transition: "all 0.2s ease-in-out",

                  "&.Mui-selected": {
                    bgcolor: "transparent",
                    color: "text.secondary",
                    borderColor: "customBorder.primary",
                  },

                  "&.Mui-selected:hover": {
                    bgcolor: "customBackground.navbar",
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
                value="dark"
                sx={{
                  textTransform: "none",
                  fontWeight: 400,
                  fontSize: "14px",
                  transition: "all 0.2s ease-in-out",

                  "&.Mui-selected": {
                    bgcolor: "transparent",
                    color: "text.secondary",
                    borderColor: "customBorder.primary",
                  },

                  "&.Mui-selected:hover": {
                    bgcolor: "customBackground.navbar",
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
          )}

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
                  color: "text.secondary",
                  borderColor: "customBorder.primary",
                },

                "&.Mui-selected:hover": {
                  bgcolor: "customBackground.navbar",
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
                  color: "text.secondary",
                  borderColor: "customBorder.primary",
                },

                "&.Mui-selected:hover": {
                  bgcolor: "customBackground.navbar",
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
              nt: "6px",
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
