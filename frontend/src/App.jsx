// src/App.jsx
import Container from '@mui/material/Container';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import Box from '@mui/material/Box';

import ProfileCard from './components/ProfileCard';
import UserList from './components/UserList';
import AvatarBadge from './components/AvatarBadge';
import UserTable from './components/UserTable';
import FAQAccordion from './components/FAQAccordion';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: '#121738',  // Dark navy background
          display: 'flex',
          flexDirection: 'column',
          fontFamily: "'Roboto', sans-serif",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            height: 55,
            bgcolor: '#24315C',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            px: 3,
            boxShadow: '0 2px 4px rgba(0,0,0,0.5)',
            zIndex: 10,
          }}
        >
          <AvatarBadge />
        </Box>

        {/* Main Content */}
        <Container
          maxWidth={false}
          disableGutters
          sx={{
            flex: 1,
            py: 5,
            display: 'flex',
            justifyContent: 'center',
            overflowY: 'auto',
            px: 4,
          }}
        >
          <Box
            sx={{
              width: '100%',
              maxWidth: 1280,
              display: 'flex',
              gap: 4,
              justifyContent: 'space-between',
              flexWrap: 'nowrap',
              alignItems: 'center',       // Vertically center children
            }}
          >
            {/* Left Column */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
                flexGrow: 1,
                minWidth: 900,
                justifyContent: 'center',  // Center content vertically within this column
              }}
            >
              {/* User Table */}
              <Box
                sx={{
                  bgcolor: '#1E273B',
                  borderRadius: 3,
                  boxShadow: '0 6px 12px rgba(0,0,0,0.5)',
                  p: 2,
                  fontSize: '1rem',
                  color: theme.palette.text.primary,
                  width: '900px',
                  maxWidth: '900px',
                  minWidth: '900px',
                  mb: 3,  // margin bottom for spacing to next row
                }}
              >
                <UserTable compact />
              </Box>

              {/* Bottom Row: UserList + FAQAccordion */}
              <Box
                sx={{
                  display: 'flex',
                  gap: 3,
                  flexWrap: 'nowrap',
                  justifyContent: 'center',
                  alignItems: 'center',   // Vertically center left row content
                }}
              >
                {/* UserList */}
                <Box
                  sx={{
                    flex: '0 0 320px',
                    bgcolor: '#1E273B',
                    borderRadius: 3,
                    boxShadow: '0 4px 8px rgba(0,0,0,0.4)',
                    p: 2,
                    color: 'white',
                    minHeight: 320,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',  // Vertically center inside box
                  }}
                >
                  <UserList compact />
                </Box>
                {/* FAQAccordion */}
                <Box
                  sx={{
                    flex: '1 1 595px',
                    bgcolor: '#1E273B',
                    borderRadius: 3,
                    boxShadow: '0 4px 8px rgba(0,0,0,0.4)',
                    p: 2,
                    color: 'white',
                    minHeight: 320,
                    maxHeight: 520,
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',  // Vertically center inside box
                  }}
                >
                  <FAQAccordion compact />
                </Box>
              </Box>
            </Box>

            {/* Right Column: Profile Card */}
            <Box
              sx={{
                flex: '0 0 280px',
                bgcolor: '#1E273B',
                borderRadius: 3,
                boxShadow: '0 6px 12px rgba(0,0,0,0.5)',
                p: 3,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',  // Center vertically content inside profile card container
                color: 'white',
                minHeight: 650,
                maxHeight: 'fit-content',
                alignSelf: 'center',       // Center this box vertically relative to the outer container
              }}
            >
              <ProfileCard compact />
            </Box>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default App;
