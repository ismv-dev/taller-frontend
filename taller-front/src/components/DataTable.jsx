import {
  Button,
  Chip,
  Paper,
  Rating,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { getMagnitudeColor } from '../utils/severityColors';

function DataTable({ sismos, onSelect }) {
  return (
    <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
      <Table size="medium" aria-label="Tabla de últimos sismos en Chile">
        <TableHead>
          <TableRow sx={{ bgcolor: 'grey.200' }}>
            <TableCell sx={{ fontWeight: 700 }}>Momento</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Referencia Geográfica</TableCell>
            <TableCell align="center" sx={{ fontWeight: 700 }}>
              Magnitud
            </TableCell>
            <TableCell align="center" sx={{ fontWeight: 700 }}>
              Severidad
            </TableCell>
            <TableCell align="center" sx={{ fontWeight: 700 }}>
              Intensidad Visual
            </TableCell>
            <TableCell align="right" sx={{ fontWeight: 700 }}>
              Profundidad
            </TableCell>
            <TableCell align="center" sx={{ fontWeight: 700 }}>
              Acción
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sismos.map((sismo) => {
            const { backgroundColor, textColor } = getMagnitudeColor(
              sismo.magnitud,
            );
            return (
              <TableRow
                key={sismo.id}
                hover
                sx={{ cursor: 'pointer' }}
                onClick={() => onSelect(sismo)}
              >
                <TableCell>
                  <Typography variant="body2" fontWeight={500}>
                    {sismo.tiempoTranscurrido}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {sismo.fechaHora}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {sismo.referenciaGeografica}
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <Typography variant="subtitle2" fontWeight={700}>
                    {sismo.magnitud.toFixed(1)} ML
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <Chip
                    label={sismo.severidad}
                    size="small"
                    sx={{
                      bgcolor: backgroundColor,
                      color: textColor,
                      fontWeight: 600,
                      minWidth: 84,
                    }}
                  />
                </TableCell>
                <TableCell align="center">
                  <Rating value={sismo.escalaVisual} max={5} readOnly size="small" />
                </TableCell>
                <TableCell align="right">
                  <Typography variant="body2">{sismo.profundidadKm} km</Typography>
                </TableCell>
                <TableCell align="center">
                  <Button
                    size="small"
                    variant="text"
                    startIcon={<VisibilityIcon />}
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelect(sismo);
                    }}
                    sx={{ textTransform: 'none' }}
                  >
                    Detalle
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default DataTable;
