import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark', // Dark mode to match the screenshot background
    primary: {
      main: '#1E88E5', // Blue for buttons, badges
      contrastText: '#fff',
    },
    secondary: {
      main: '#FBC02D', // Gold/yellow accent used for text highlights and bar colors
      contrastText: '#000',
    },
    background: {
      default: '#121424', // Dark blue background color
      paper: '#1D2330',   // Slightly lighter for cards and tables
    },
    text: {
      primary: '#FBC02D', // Gold/yellow text highlights
      secondary: '#c3c4ca', // Soft grey for secondary text
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: {
    borderRadius: 8,
  },
});

export default theme;