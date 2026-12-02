import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchSismos } from '../services/bffClient';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [sismos, setSismos] = useState([]);
  const [fuente, setFuente] = useState('');
  const [degradado, setDegradado] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const [actualizadoEn, setActualizadoEn] = useState('');
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const aplicarRespuesta = useCallback((data) => {
    setSismos(Array.isArray(data.sismos) ? data.sismos : []);
    setFuente(data.fuente || '');
    setDegradado(Boolean(data.degradado));
    setMensaje(data.mensaje || null);
    setActualizadoEn(data.actualizadoEn || '');
    setTotal(typeof data.total === 'number' ? data.total : 0);
  }, []);

  const refrescarSismos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchSismos();
      aplicarRespuesta(data);
      return { ok: true, degradado: Boolean(data.degradado), mensaje: data.mensaje };
    } catch (err) {
      const errorMsg =
        err?.response?.data?.message ||
        'No se pudo establecer comunicación con el servicio BFF.';
      setError(errorMsg);
      return { ok: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  }, [aplicarRespuesta]);

  useEffect(() => {
    let activo = true;

    fetchSismos()
      .then((data) => {
        if (!activo) {
          return;
        }
        aplicarRespuesta(data);
        setError(null);
      })
      .catch((err) => {
        if (!activo) {
          return;
        }
        const errorMsg =
          err?.response?.data?.message ||
          'No se pudo establecer comunicación con el servicio BFF.';
        setError(errorMsg);
      })
      .finally(() => {
        if (activo) {
          setLoading(false);
        }
      });

    return () => {
      activo = false;
    };
  }, [aplicarRespuesta]);

  const value = {
    sismos,
    fuente,
    degradado,
    mensaje,
    actualizadoEn,
    total,
    loading,
    error,
    refrescarSismos,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData debe utilizarse dentro de un DataProvider');
  }
  return context;
}
