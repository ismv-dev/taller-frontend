import { Controller, Get } from '@nestjs/common';
import { SismosResponseDto } from '../dto/sismos-client.dto';
import { SismosService } from './sismos.service';

@Controller('api/sismos')
export class SismosController {
  constructor(private readonly sismosService: SismosService) {}

  @Get()
  async obtenerSismos(): Promise<SismosResponseDto> {
    return this.sismosService.obtenerSismos();
  }
}
