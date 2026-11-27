import { Controller, Get, Param } from '@nestjs/common';
import { AtencionesService } from './atenciones.service';
import { Atenciones } from '../dto/atenciones';
import { AtencionesMapper } from '../utils/atenciones-mapper';

@Controller('atenciones')
export class AtencionesController {
  private readonly mapper = new AtencionesMapper();

  constructor(private readonly atencionesService: AtencionesService) {}

  @Get()
  async getAtenciones(): Promise<Atenciones[]> {
    const atencionesApi = await this.atencionesService.getAtenciones();
    return atencionesApi.map((atencion) =>
      this.mapper.mapAtenciones(atencion),
    );
  }

  @Get(':id')
  async getAtencionById(@Param('id') id: string): Promise<Atenciones> {
    const atencionApi = await this.atencionesService.getAtencionById(id);
    return this.mapper.mapAtenciones(atencionApi);
  }
}
