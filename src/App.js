import React, { useState } from "react";
import {
  ThemeProvider,
  createTheme,
} from "@mui/material/styles";
import {
  CssBaseline,
  Button,
  Typography,
  Box,
  Paper,
  Switch,
} from "@mui/material";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Toggle Theme
  const handleToggle = () => {
    setDarkMode(!darkMode);
  };

  // Create Theme
  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          marginTop: "50px",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        
        {/* Toggle Switch */}
        <Box sx={{ marginBottom: "20px" }}>
          <Typography>
            {darkMode ? "Dark Mode 🌙" : "Light Mode ☀️"}
          </Typography>
          <Switch checked={darkMode} onChange={handleToggle} />
        </Box>

        {/* UI Card */}
        <Paper sx={{ padding: 3, width: 300 }}>
          <Typography variant="h5" gutterBottom>
            Theme Demo
          </Typography>

          <Typography variant="body2" sx={{ mb: 2 }}>
            Toggle between Light and Dark mode using MUI.
          </Typography>

          <Button variant="contained" fullWidth>
            Action Button
          </Button>
        </Paper>

      </Box>
    </ThemeProvider>
  );
}

export default App;