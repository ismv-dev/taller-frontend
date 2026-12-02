import { useMemo, useState } from 'react';
import {
  Alert,
  Badge,
  Box,
  Button,
  Chip,
  CircularProgress,
  Fab,
  Paper,
  Snackbar,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import DownloadIcon from '@mui/icons-material/Download';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import DataCard from '../components/DataCard';
import DataDetailDialog from '../components/DataDetailDialog';
import DataTable from '../components/DataTable';
import ExportDialog from '../components/ExportDialog';
import { useData } from '../context/DataContext';
import { exportSismosToCsv, exportSismosToJson } from '../utils/exportData';
import { FILTER_SEVERITY_STYLES } from '../utils/severityColors';

const FILTROS = ['Todos', 'Leve', 'Moderado', 'Fuerte'];

function ImplementationContainer() {
  const {
    sismos,
    fuente,
    degradado,
    mensaje,
    actualizadoEn,
    total,
    loading,
    error,
    refrescarSismos,
  } = useData();

  const [filtroSeveridad, setFiltroSeveridad] = useState('Todos');
  const [selectedSismo, setSelectedSismo] = useState(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: 'success',
    text: '',
  });

  const sismosFiltrados = useMemo(() => {
    if (filtroSeveridad === 'Todos') {
      return sismos;
    }
    return sismos.filter((item) => item.severidad === filtroSeveridad);
  }, [sismos, filtroSeveridad]);

  const destacados = useMemo(
    () => [...sismosFiltrados].sort((a, b) => b.magnitud - a.magnitud).slice(0, 3),
    [sismosFiltrados],
  );

  const handleRefresh = async () => {
    const result = await refrescarSismos();
    if (!result.ok) {
      setSnackbar({
        open: true,
        severity: 'error',
        text: result.error || 'Error al actualizar los sismos.',
      });
      return;
    }
    if (result.degradado) {
      setSnackbar({
        open: true,
        severity: 'warning',
        text: 'Datos recargados en modo respaldo desde el BFF.',
      });
      return;
    }
    setSnackbar({
      open: true,
      severity: 'success',
      text: 'Listado de sismos actualizado.',
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleExportJson = () => {
    exportSismosToJson(sismosFiltrados);
    setExportOpen(false);
    setSnackbar({
      open: true,
      severity: 'success',
      text: 'Archivo JSON descargado correctamente.',
    });
  };

  const handleExportCsv = () => {
    exportSismosToCsv(sismosFiltrados);
    setExportOpen(false);
    setSnackbar({
      open: true,
      severity: 'success',
      text: 'Archivo CSV descargado correctamente.',
    });
  };

  return (
    <div className="container py-4">
      <Tooltip title="Actualizar sismos" placement="right">
        <Fab
          color="primary"
          aria-label="Actualizar sismos"
          onClick={handleRefresh}
          disabled={loading}
          sx={{
            position: 'fixed',
            bottom: 20,
            right: 10,
            zIndex: 1100,
          }}
        >
          {loading ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            <RefreshIcon />
          )}
        </Fab>
      </Tooltip>

      <Paper elevation={2} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
        <div className="row align-items-center g-3">
          <div className="col-12 col-md-8">
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, mb: 0.5 }}>
              <Badge badgeContent={total} color="primary" max={99}>
                <NotificationsActiveIcon color="primary" />
              </Badge>
              <Typography variant="h4" component="h1" fontWeight={700}>
                Actividad Sísmica Reciente
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Fuente: {fuente || 'Conectando con BFF...'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {actualizadoEn ? `Última consulta: ${actualizadoEn} (CL)` : ''}
            </Typography>
          </div>
          <div className="col-12 col-md-4 d-flex justify-content-md-end gap-2 flex-wrap">
            <Button
              variant="outlined"
              onClick={() => setExportOpen(true)}
              disabled={sismosFiltrados.length === 0}
              startIcon={<DownloadIcon />}
              sx={{ textTransform: 'none', fontWeight: 600, px: 2.5 }}
            >
              Exportar
            </Button>
          </div>
        </div>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {degradado && mensaje && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          {mensaje}
        </Alert>
      )}

      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        flexWrap="wrap"
        alignItems="center"
        sx={{ mb: 3 }}
      >
        <Typography variant="body2" fontWeight={600} color="text.secondary" sx={{ mr: 1 }}>
          Filtrar por severidad:
        </Typography>
        {FILTROS.map((nivel) => {
          const isSelected = filtroSeveridad === nivel;
          const style = FILTER_SEVERITY_STYLES[nivel];
          const customSx = style
            ? isSelected
              ? {
                  bgcolor: style.filledBg,
                  color: style.filledText,
                  fontWeight: 600,
                  '&:hover': { bgcolor: style.filledBg, filter: 'brightness(0.95)' },
                }
              : {
                  borderColor: style.outlinedBorder,
                  color: style.outlinedText,
                  fontWeight: 600,
                  '&:hover': { bgcolor: style.hoverBg },
                }
            : { fontWeight: 600 };

          return (
            <Chip
              key={nivel}
              label={nivel}
              clickable
              color={!style && isSelected ? 'primary' : 'default'}
              variant={isSelected ? 'filled' : 'outlined'}
              onClick={() => setFiltroSeveridad(nivel)}
              sx={customSx}
            />
          );
        })}
      </Stack>

      {loading && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1.5,
            py: 3,
            mb: 2,
          }}
        >
          <CircularProgress size={28} />
          <Typography variant="body2" color="text.secondary" fontWeight={500}>
            Consultando datos del BFF...
          </Typography>
        </Box>
      )}

      {loading && sismos.length === 0 ? null : sismosFiltrados.length === 0 ? (
        <Alert severity="info">
          No existen registros sísmicos para el filtro seleccionado.
        </Alert>
      ) : (
        <>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Eventos Más Intensos
          </Typography>
          <div className="row g-3 mb-4">
            {destacados.map((sismo) => (
              <div className="col-12 col-md-6 col-lg-4" key={sismo.id}>
                <DataCard sismo={sismo} onSelect={setSelectedSismo} />
              </div>
            ))}
          </div>

          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Registro ({sismosFiltrados.length} eventos)
          </Typography>
          <DataTable sismos={sismosFiltrados} onSelect={setSelectedSismo} />
        </>
      )}

      <DataDetailDialog
        sismo={selectedSismo}
        open={Boolean(selectedSismo)}
        onClose={() => setSelectedSismo(null)}
      />

      <ExportDialog
        open={exportOpen}
        total={sismosFiltrados.length}
        onClose={() => setExportOpen(false)}
        onExportJson={handleExportJson}
        onExportCsv={handleExportCsv}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        fullWidth
        anchorOrigin={{ vertical: 'top', horizontal: "left"}}
        sx={{ mt: 6 }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.text}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default ImplementationContainer;
