import dayjs from 'dayjs';
import 'dayjs/locale/es.js';
import customParseFormat from 'dayjs/plugin/customParseFormat.js';
import relativeTime from 'dayjs/plugin/relativeTime.js';
import timezone from 'dayjs/plugin/timezone.js';
import utc from 'dayjs/plugin/utc.js';
import { SismoApiDto } from '../dto/sismos-api.dto';
import {
  SeveridadColor,
  SeveridadSismo,
  SismoClientDto,
} from '../dto/sismos-client.dto';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);
dayjs.extend(relativeTime);

const CHILE_TZ = 'America/Santiago';

export class SismosMapper {
  static clasificarSeveridad(magnitud: number): {
    severidad: SeveridadSismo;
    color: SeveridadColor;
  } {
    if (magnitud < 4.0) {
      return { severidad: 'Leve', color: 'success' };
    }
    if (magnitud <= 5.5) {
      return { severidad: 'Moderado', color: 'warning' };
    }
    return { severidad: 'Fuerte', color: 'error' };
  }

  static normalizarEscala(magnitud: number): number {
    if (magnitud < 3) {
      return 1;
    }
    if (magnitud < 5) {
      return 2;
    }
    if (magnitud < 7) {
      return 3;
    }
    if (magnitud <= 8) {
      return 4;
    }
    return 5;
  }

  static toClient(raw: SismoApiDto, index: number): SismoClientDto {
    const magnitudNumero = Number.parseFloat(raw.Magnitud);
    const magnitud = Number.isFinite(magnitudNumero)
      ? Number(magnitudNumero.toFixed(1))
      : 0;

    const profundidadNumero = Number.parseFloat(raw.Profundidad);
    const profundidadKm = Number.isFinite(profundidadNumero)
      ? Math.round(profundidadNumero)
      : 0;

    const fechaChilena = dayjs.tz(raw.Fecha, 'YYYY-MM-DD HH:mm:ss', CHILE_TZ);
    const fechaValida = fechaChilena.isValid()
      ? fechaChilena
      : dayjs().tz(CHILE_TZ);

    const fechaUpdate = dayjs(raw.FechaUpdate);
    const fechaActualizacion = fechaUpdate.isValid()
      ? fechaUpdate.tz(CHILE_TZ).format('DD/MM/YYYY HH:mm:ss')
      : dayjs().tz(CHILE_TZ).format('DD/MM/YYYY HH:mm:ss');

    const { severidad, color } = SismosMapper.clasificarSeveridad(magnitud);
    const escalaVisual = SismosMapper.normalizarEscala(magnitud);
    const referencia = raw.RefGeografica?.trim() || 'Ubicación no especificada';

    return {
      id: `${fechaValida.valueOf()}-${index}`,
      fechaHora: fechaValida.format('DD/MM/YYYY HH:mm:ss'),
      fecha: fechaValida.format('DD/MM/YYYY'),
      hora: fechaValida.format('HH:mm:ss'),
      tiempoTranscurrido: fechaValida.locale('es').fromNow(),
      referenciaGeografica: referencia,
      magnitud,
      profundidadKm,
      severidad,
      severidadColor: color,
      escalaVisual,
      fechaActualizacion,
    };
  }

  static toClientList(rawList: SismoApiDto[]): SismoClientDto[] {
    return rawList.map((item, index) => SismosMapper.toClient(item, index));
  }
}
