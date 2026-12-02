function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function escapeCsvField(value) {
  const text = value === null || value === undefined ? '' : String(value);
  if (text.includes(',') || text.includes('"') || text.includes('\n')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function exportSismosToJson(sismos, filename = 'sismos-chile.json') {
  const payload = JSON.stringify(sismos, null, 2);
  const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
  triggerDownload(blob, filename);
}

export function exportSismosToCsv(sismos, filename = 'sismos-chile.csv') {
  const headers = [
    'Fecha y Hora',
    'Fecha',
    'Hora',
    'Tiempo Transcurrido',
    'Referencia Geografica',
    'Magnitud (ML)',
    'Profundidad (km)',
    'Severidad',
    'Intensidad Visual',
    'Ultima Actualizacion',
  ];

  const rows = sismos.map((sismo) =>
    [
      sismo.fechaHora,
      sismo.fecha,
      sismo.hora,
      sismo.tiempoTranscurrido,
      sismo.referenciaGeografica,
      sismo.magnitud,
      sismo.profundidadKm,
      sismo.severidad,
      sismo.escalaVisual,
      sismo.fechaActualizacion,
    ]
      .map(escapeCsvField)
      .join(','),
  );

  const csvContent = `\uFEFF${[headers.join(','), ...rows].join('\n')}`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
  triggerDownload(blob, filename);
}
