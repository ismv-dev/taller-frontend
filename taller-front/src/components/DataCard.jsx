import {
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  Rating,
  Typography,
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LayersIcon from '@mui/icons-material/Layers';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { getMagnitudeColor } from '../utils/severityColors';

function DataCard({ sismo, onSelect }) {
  const { backgroundColor, textColor } = getMagnitudeColor(sismo.magnitud);

  return (
    <Card
      elevation={2}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 2,
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 5,
        },
      }}
    >
      <CardHeader
        avatar={
          <Avatar
            sx={{
              bgcolor: backgroundColor,
              color: textColor,
              fontWeight: 700,
              width: 46,
              height: 46,
            }}
          >
            {sismo.magnitud.toFixed(1)}
          </Avatar>
        }
        action={
          <Chip
            label={sismo.severidad}
            size="small"
            sx={{
              bgcolor: backgroundColor,
              color: textColor,
              fontWeight: 600,
            }}
          />
        }
        title={
          <Typography variant="subtitle1" fontWeight={600} lineHeight={1.3}>
            {sismo.referenciaGeografica}
          </Typography>
        }
        subheader={sismo.tiempoTranscurrido}
      />

      <CardContent sx={{ flexGrow: 1, pt: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
          <Typography variant="body2" color="text.secondary">
            Intensidad visual:
          </Typography>
          <Rating value={sismo.escalaVisual} max={5} readOnly size="small" />
        </Box>

        <Divider sx={{ my: 1.5 }} />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AccessTimeIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              {sismo.fechaHora} (CL)
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LayersIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              Profundidad: {sismo.profundidadKm} km
            </Typography>
          </Box>
        </Box>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
        <Button
          size="small"
          variant="contained"
          startIcon={<VisibilityIcon />}
          onClick={() => onSelect(sismo)}
          fullWidth
          sx={{ textTransform: 'none', py: 1.2 }}
        >
          Ver detalle
        </Button>
      </CardActions>
    </Card>
  );
}

export default DataCard;
