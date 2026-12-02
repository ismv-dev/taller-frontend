import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone.js';
import utc from 'dayjs/plugin/utc.js';
import { SismoApiDto } from '../dto/sismos-api.dto';
import { SismoClientDto, SismosResponseDto } from '../dto/sismos-client.dto';
import { SismosMapper } from '../utils/sismos-mapper';

dayjs.extend(utc);
dayjs.extend(timezone);

const CHILE_TZ = 'America/Santiago';
const GAEL_SISMOS_URL = 'https://api.gael.cloud/general/public/sismos';

interface UltimoRespaldo {
  sismos: SismoClientDto[];
  actualizadoEn: string;
}

@Injectable()
export class SismosService {
  private readonly logger = new Logger(SismosService.name);
  private readonly apiUrl = process.env.SISMOS_API_URL ?? GAEL_SISMOS_URL;
  private readonly timeoutMs = 8000;
  private ultimoRespaldo: UltimoRespaldo | null = null;

  async obtenerSismos(): Promise<SismosResponseDto> {
    const actualizadoEn = dayjs().tz(CHILE_TZ).format('DD/MM/YYYY HH:mm:ss');

    try {
      const response = await axios.get<SismoApiDto[]>(this.apiUrl, {
        timeout: this.timeoutMs,
      });
      if (!Array.isArray(response.data)) {
        throw new Error('La respuesta de la API externa no es un arreglo válido');
      }

      const sismos = SismosMapper.toClientList(response.data);
      this.ultimoRespaldo = { sismos, actualizadoEn };

      return {
        fuente: 'Gael Cloud, Centro Sismológico Nacional (CSN)',
        degradado: false,
        mensaje: null,
        actualizadoEn,
        total: sismos.length,
        sismos,
      };
    } catch (error: unknown) {
      const detalle =
        error instanceof Error ? error.message : 'Error desconocido de red';
      this.logger.warn(
        `Fallo al consultar API externa de sismos, activando fallback: ${detalle}`,
      );
      return this.construirRespuestaFallback(actualizadoEn);
    }
  }

  private construirRespuestaFallback(actualizadoEn: string): SismosResponseDto {
    if (this.ultimoRespaldo) {
      return {
        fuente: 'Respaldo local del BFF (últimos datos consultados)',
        degradado: true,
        mensaje:
          'No fue posible conectar con la API externa de Gael Cloud. Se muestran los últimos datos consultados hasta que vuelva a estar disponible.',
        actualizadoEn: this.ultimoRespaldo.actualizadoEn,
        total: this.ultimoRespaldo.sismos.length,
        sismos: this.ultimoRespaldo.sismos,
      };
    }

    return {
      fuente: 'Respaldo local del BFF (sin datos previos)',
      degradado: true,
      mensaje:
        'No fue posible conectar con la API externa de Gael Cloud y aún no hay datos previos almacenados.',
      actualizadoEn,
      total: 0,
      sismos: [],
    };
  }
}
