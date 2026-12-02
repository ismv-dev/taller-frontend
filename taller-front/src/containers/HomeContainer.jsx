import ArchitectureIcon from '@mui/icons-material/Architecture';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PublicIcon from '@mui/icons-material/Public';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Paper,
  Typography
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ismaelFoto from '../assets/ismael-foto.jpg';

const INTEGRANTES = [
  {
    nombre: 'Ismael Galindo',
    foto: ismaelFoto,
  },
];

function HomeContainer() {
  return (
    <div className="container py-4 py-md-5">
      <Paper
        elevation={3}
        sx={{
          p: { xs: 3, md: 5 },
          mb: 4,
          borderRadius: 3,
          background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 100%)',
          color: 'common.white',
        }}
      >
        <Chip
          label="Caso 3"
          sx={{
            bgcolor: 'rgba(255,255,255,0.2)',
            color: 'common.white',
            fontWeight: 600,
            mb: 2,
          }}
        />
        <Typography variant="h3" component="h1" fontWeight={700} gutterBottom>
          Últimos Sismos en Chile
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.92, maxWidth: 780, mb: 3 }}>
          Aplicación web en Vite con React 19, Material UI y un
          servicio Backend for Frontend (BFF) en NestJS que adapta los datos del
          Centro Sismológico Nacional vía Gael Cloud API.
        </Typography>
        <Button
          component={RouterLink}
          to="/implementacion"
          variant="contained"
          size="large"
          endIcon={<ArrowForwardIcon />}
          sx={{
            bgcolor: 'common.white',
            color: 'primary.dark',
            fontWeight: 700,
            textTransform: 'none',
            '&:hover': { bgcolor: 'grey.100' },
          }}
        >
          Ver últimos sismos
        </Button>
      </Paper>

      <div className="row g-4 mb-4">
        <div className="col-12 col-md-6">
          <Card elevation={2} sx={{ height: '100%', borderRadius: 2 }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <PublicIcon />
                </Avatar>
                <Typography variant="h6" fontWeight={700}>
                  API Pública Seleccionada
                </Typography>
              </Box>
              <Typography variant="body1" color="text.secondary" paragraph>
                Se consume el endpoint público de <strong>Gael Cloud</strong>{' '}
                (api.gael.cloud/general/public/sismos), que publica
                en tiempo real la actividad sísmica en territorio chileno
                registrada por el Centro Sismológico Nacional (CSN).
              </Typography>
            </CardContent>
          </Card>
        </div>

        <div className="col-12 col-md-6">
          <Card elevation={2} sx={{ height: '100%', borderRadius: 2 }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Avatar sx={{ bgcolor: 'secondary.main' }}>
                  <ArchitectureIcon />
                </Avatar>
                <Typography variant="h6" fontWeight={700}>
                  Rol de la Capa BFF (NestJS)
                </Typography>
              </Box>
              <Typography variant="body1" color="text.secondary" paragraph>
                El cliente React consulta exclusivamente al BFF en{' '}
                "GET /api/sismos". El BFF separa DTOs externos y de
                cliente, formatea fechas al estándar chileno con Dayjs, calcula
                tiempo transcurrido, clasifica severidad, normaliza intensidad visual
                (1 a 5) y entrega un fallback estructurado ante fallos externos.
              </Typography>
            </CardContent>
          </Card>
        </div>
      </div>

      <Typography variant="h5" fontWeight={700} sx={{ mb: 2.5 }}>
        Integrantes del Equipo
      </Typography>

      <div className="row g-4">
        {INTEGRANTES.map((integrante) => (
          <div className="col-6 col-md-4" key={integrante.correo}>
            <Card elevation={2} sx={{ borderRadius: 2 }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar
                    src={integrante.foto}
                    alt={integrante.nombre}
                    sx={{
                      bgcolor: 'primary.main',
                      width: 52,
                      height: 52,
                      fontWeight: 700,
                    }}
                  />
                  <Box>
                    <Typography variant="h6" fontWeight={700}>
                      {integrante.nombre}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomeContainer;
