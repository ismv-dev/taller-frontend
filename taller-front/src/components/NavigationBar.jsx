import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';
import HomeIcon from '@mui/icons-material/Home';
import SensorsIcon from '@mui/icons-material/Sensors';
import { Link as RouterLink, useLocation } from 'react-router-dom';

function NavigationBar() {
  const location = useLocation();

  return (
    <AppBar position="sticky" elevation={2}>
      <div className="container">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <PublicIcon />
            <Typography
              variant="h6"
              component={RouterLink}
              to="/"
              sx={{
                color: 'inherit',
                textDecoration: 'none',
                fontWeight: 700,
                letterSpacing: 0.3,
              }}
            >
              Sismos Chile
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              component={RouterLink}
              to="/"
              color="inherit"
              startIcon={<HomeIcon />}
              variant={location.pathname === '/' ? 'outlined' : 'text'}
              sx={{
                borderColor: 'rgba(255,255,255,0.6)',
                textTransform: 'none',
                fontWeight: 500,
              }}
            >
              Inicio
            </Button>
            <Button
              component={RouterLink}
              to="/implementacion"
              color="inherit"
              startIcon={<SensorsIcon />}
              variant={
                location.pathname === '/implementacion' ? 'outlined' : 'text'
              }
              sx={{
                borderColor: 'rgba(255,255,255,0.6)',
                textTransform: 'none',
                fontWeight: 500,
              }}
            >
              Implementación
            </Button>
          </Box>
        </Toolbar>
      </div>
    </AppBar>
  );
}

export default NavigationBar;
