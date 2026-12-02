import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DataObjectIcon from '@mui/icons-material/DataObject';
import TableViewIcon from '@mui/icons-material/TableView';

function ExportDialog({ open, total, onClose, onExportJson, onExportCsv }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs" slotProps={{ paper: {sx: { borderRadius: '18px' }} }}>
      <DialogTitle
        sx={{
          fontWeight: 700,
          pb: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        Exportar Datos de Sismos
        <IconButton aria-label="Cerrar" onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
          Selecciona el formato para descargar los {total} registros mostrados:
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<DataObjectIcon />}
            onClick={onExportJson}
            fullWidth
            sx={{
              bgcolor: '#5e35b1',
              color: '#ffffff',
              textTransform: 'none',
              fontWeight: 600,
              py: 1.25,
              '&:hover': { bgcolor: '#4527a0' },
            }}
          >
            Descargar JSON
          </Button>

          <Button
            variant="contained"
            size="large"
            startIcon={<TableViewIcon />}
            onClick={onExportCsv}
            fullWidth
            sx={{
              bgcolor: '#2e7d32',
              color: '#ffffff',
              textTransform: 'none',
              fontWeight: 600,
              py: 1.25,
              '&:hover': { bgcolor: '#1b5e20' },
            }}
          >
            Descargar CSV
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default ExportDialog;
