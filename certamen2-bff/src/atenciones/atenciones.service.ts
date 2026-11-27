import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import axios from 'axios';
import { AtencionesApi } from '../dto/atenciones-api';

const baseUrl = 'http://localhost:3001/api';

@Injectable()
export class AtencionesService {
  async getAtenciones(): Promise<AtencionesApi[]> {
    try {
      const response = await axios.get<AtencionesApi[]>(
        `${baseUrl}/atenciones`,
      );
      return response.data;
    } catch {
      throw new InternalServerErrorException(
        'Error al obtener las atenciones desde el servicio externo',
      );
    }
  }

  async getAtencionById(id: string): Promise<AtencionesApi> {
    try {
      const response = await axios.get<AtencionesApi>(baseUrl+"/atenciones/"+id);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new NotFoundException(`Atención con id ${id} no encontrada`);
      }

      throw new InternalServerErrorException(
        'Error al obtener la atención desde el servicio externo',
      );
    }
  }
}
