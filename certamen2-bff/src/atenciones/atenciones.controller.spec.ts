import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { AtencionesApi } from '../dto/atenciones-api';
import { AtencionesController } from './atenciones.controller';
import { AtencionesService } from './atenciones.service';

describe('AtencionesController', () => {
  let controller: AtencionesController;
  let service: {
    getAtenciones: jest.Mock;
    getAtencionById: jest.Mock;
  };

  const mockAtencionApi: AtencionesApi = {
    id: '1',
    pacienteRut: '12.345.678-9',
    pacienteNombre: 'Constanza',
    pacienteApellido: 'Valenzuela',
    medicoNombre: 'Roberto',
    medicoApellido: 'Munoz',
    especialidad: 'CARDIOLOGIA',
    fechaHora: '2026-11-27T10:30:00Z',
    prevision: 'FONASA',
    valorConsulta: 50000,
    estado: 'CONFIRMADA',
    boxAtencion: 'Box 12',
    observacionesInternas: 'Confidencial',
    sucursal: 'Viña del Mar',
    codigoArancelario: '01-01-001',
  };

  beforeEach(async () => {
    service = {
      getAtenciones: jest.fn(),
      getAtencionById: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AtencionesController],
      providers: [{ provide: AtencionesService, useValue: service }],
    }).compile();

    controller = module.get<AtencionesController>(AtencionesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return mapped atenciones list', async () => {
    service.getAtenciones.mockResolvedValue([mockAtencionApi]);

    const result = await controller.getAtenciones();

    expect(result).toEqual([
      {
        id: '1',
        pacienteNombreApellido: 'C. Valenzuela',
        medicoNombreApellido: 'R. Munoz',
        especialidad: 'cardiologia',
        fechaHora: '2026-11-27T10:30:00Z',
        prevision: 'FONASA',
        copagoPaciente: 10000,
        estado: 'CONFIRMADA',
      },
    ]);
  });

  it('should return mapped atencion by id', async () => {
    service.getAtencionById.mockResolvedValue(mockAtencionApi);

    const result = await controller.getAtencionById('1');

    expect(service.getAtencionById).toHaveBeenCalledWith('1');
    expect(result).toEqual({
      id: '1',
      pacienteNombreApellido: 'C. Valenzuela',
      medicoNombreApellido: 'R. Munoz',
      especialidad: 'cardiologia',
      fechaHora: '2026-11-27T10:30:00Z',
      prevision: 'FONASA',
      copagoPaciente: 10000,
      estado: 'CONFIRMADA',
    });
  });

  it('should propagate NotFoundException when id does not exist', async () => {
    service.getAtencionById.mockRejectedValue(new NotFoundException());

    await expect(controller.getAtencionById('999')).rejects.toThrow(
      NotFoundException,
    );
  });
});
