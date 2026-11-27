import { Atenciones } from '../dto/atenciones';
import { AtencionesApi } from '../dto/atenciones-api';
import { AtencionesMapper } from './atenciones-mapper';

describe('AtencionesMapper', () => {
  const mapper = new AtencionesMapper();

  const createAtencionApi = (
    overrides: Partial<AtencionesApi> = {},
  ): AtencionesApi =>
    Object.assign(new AtencionesApi(), {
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
      observacionesInternas: 'Paciente con antecedentes confidenciales',
      sucursal: 'Viña del Mar',
      codigoArancelario: '01-01-001',
      ...overrides,
    });

  it('should be defined', () => {
    expect(mapper).toBeDefined();
  });

  it('should map AtencionesApi to reduced Atenciones DTO without sensitive fields', () => {
    const result = mapper.mapAtenciones(createAtencionApi());

    expect(result).toBeInstanceOf(Atenciones);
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

    expect(result).not.toHaveProperty('pacienteRut');
    expect(result).not.toHaveProperty('boxAtencion');
    expect(result).not.toHaveProperty('observacionesInternas');
    expect(result).not.toHaveProperty('sucursal');
    expect(result).not.toHaveProperty('codigoArancelario');
    expect(result).not.toHaveProperty('valorConsulta');
  });

  it('should calculate copagoPaciente correctly according to prevision', () => {
    expect(
      mapper.mapAtenciones(createAtencionApi({ prevision: 'FONASA' }))
        .copagoPaciente,
    ).toBe(10000);
    expect(
      mapper.mapAtenciones(createAtencionApi({ prevision: 'ISAPRE' }))
        .copagoPaciente,
    ).toBe(15000);
    expect(
      mapper.mapAtenciones(createAtencionApi({ prevision: 'PARTICULAR' }))
        .copagoPaciente,
    ).toBe(50000);
  });
});
