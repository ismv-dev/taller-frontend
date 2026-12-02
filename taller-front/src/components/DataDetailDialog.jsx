import {
  Box,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Rating,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import { getMagnitudeColor } from '../utils/severityColors';

function DataDetailDialog({ sismo, open, onClose }) {
  if (!sismo) {
    return null;
  }

  const { backgroundColor, textColor } = getMagnitudeColor(sismo.magnitud);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" slotProps={{ paper: {sx: { borderRadius: '18px' }} }}>
      <DialogTitle
        sx={{
          fontWeight: 700,
          pb: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        Detalle del Evento Sísmico
        <IconButton aria-label="Cerrar" onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1.5,
            mb: 2,
          }}
        >
          <Typography variant="h6" fontWeight={600}>
            {sismo.referenciaGeografica}
          </Typography>
          <Chip
            label={`${sismo.severidad} (${sismo.magnitud.toFixed(1)} ML)`}
            sx={{
              bgcolor: backgroundColor,
              color: textColor,
              fontWeight: 600,
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Escala normalizada:
          </Typography>
          <Rating value={sismo.escalaVisual} max={5} readOnly />
          <Typography variant="body2" fontWeight={600}>
            ({sismo.escalaVisual}/5)
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <div className="row g-3">
          <div className="col-6">
            <Typography variant="caption" color="text.secondary" display="block">
              Fecha local (Chile)
            </Typography>
            <Typography variant="body1" fontWeight={500}>
              {sismo.fecha}
            </Typography>
          </div>
          <div className="col-6">
            <Typography variant="caption" color="text.secondary" display="block">
              Hora local (Chile)
            </Typography>
            <Typography variant="body1" fontWeight={500}>
              {sismo.hora}
            </Typography>
          </div>
          <div className="col-6">
            <Typography variant="caption" color="text.secondary" display="block">
              Tiempo transcurrido
            </Typography>
            <Typography variant="body1" fontWeight={500}>
              {sismo.tiempoTranscurrido}
            </Typography>
          </div>
          <div className="col-6">
            <Typography variant="caption" color="text.secondary" display="block">
              Profundidad
            </Typography>
            <Typography variant="body1" fontWeight={500}>
              {sismo.profundidadKm} km
            </Typography>
          </div>
          <div className="col-12">
            <Typography variant="caption" color="text.secondary" display="block">
              Última actualización del registro (CSN / Gael Cloud)
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {sismo.fechaActualizacion}
            </Typography>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default DataDetailDialog;
