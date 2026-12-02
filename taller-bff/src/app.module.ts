import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SismosController } from './sismos/sismos.controller';
import { SismosService } from './sismos/sismos.service';

@Module({
  imports: [],
  controllers: [AppController, SismosController],
  providers: [AppService, SismosService],
})
export class AppModule {}
