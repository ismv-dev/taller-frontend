import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import axios, { AxiosError, AxiosHeaders } from 'axios';
import { AtencionesApi } from '../dto/atenciones-api';
import { AtencionesService } from './atenciones.service';

describe('AtencionesService', () => {
  let service: AtencionesService;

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
    const module: TestingModule = await Test.createTestingModule({
      providers: [AtencionesService],
    }).compile();

    service = module.get<AtencionesService>(AtencionesService);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all atenciones from external API', async () => {
    jest.spyOn(axios, 'get').mockResolvedValue({ data: [mockAtencionApi] });

    const result = await service.getAtenciones();

    expect(result).toEqual([mockAtencionApi]);
  });

  it('should throw InternalServerErrorException when getAtenciones fails', async () => {
    jest.spyOn(axios, 'get').mockRejectedValue(new Error('Network error'));

    await expect(service.getAtenciones()).rejects.toThrow(
      InternalServerErrorException,
    );
  });

  it('should return an atencion by id', async () => {
    jest.spyOn(axios, 'get').mockResolvedValue({ data: mockAtencionApi });

    const result = await service.getAtencionById('1');

    expect(result).toEqual(mockAtencionApi);
  });

  it('should throw NotFoundException when external API returns 404', async () => {
    const axiosError = new AxiosError(
      'Not Found',
      'ERR_BAD_REQUEST',
      undefined,
      undefined,
      {
        status: 404,
        statusText: 'Not Found',
        headers: {},
        config: { headers: new AxiosHeaders() },
        data: {},
      },
    );
    jest.spyOn(axios, 'get').mockRejectedValue(axiosError);

    await expect(service.getAtencionById('999')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('should throw InternalServerErrorException when getAtencionById fails with 500', async () => {
    jest.spyOn(axios, 'get').mockRejectedValue(new Error('Server down'));

    await expect(service.getAtencionById('1')).rejects.toThrow(
      InternalServerErrorException,
    );
  });
});
