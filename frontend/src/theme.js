import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#8B5E3B", // warm brown hotel color
    },
    secondary: {
      main: "#DAC5A7", // beige soft gold
    },
  },
  typography: {
    fontFamily: "'Poppins', sans-serif",
  },
});

export default theme;