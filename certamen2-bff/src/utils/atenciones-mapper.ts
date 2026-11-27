import { Atenciones } from '../dto/atenciones';
import { AtencionesApi } from '../dto/atenciones-api';

export class AtencionesMapper {
  public mapAtenciones(atencionesApi: AtencionesApi): Atenciones {
    const copagos: Record<string, number> = {
      FONASA: 0.2,
      ISAPRE: 0.3,
      PARTICULAR: 1,
    };
    const atenciones = new Atenciones();
    const prevision = (atencionesApi.prevision ?? 'PARTICULAR').toUpperCase();
    const porcentaje = copagos[prevision] ?? 1;

    atenciones.id = atencionesApi.id;
    atenciones.pacienteNombreApellido = `${atencionesApi.pacienteNombre.trim()[0].toUpperCase()}. ${atencionesApi.pacienteApellido.trim()}`;
    atenciones.medicoNombreApellido = `${atencionesApi.medicoNombre.trim()[0].toUpperCase()}. ${atencionesApi.medicoApellido.trim()}`;
    atenciones.especialidad = atencionesApi.especialidad.trim().toLowerCase();
    atenciones.fechaHora = atencionesApi.fechaHora;
    atenciones.prevision = atencionesApi.prevision;
    atenciones.copagoPaciente = Math.round(
      atencionesApi.valorConsulta * porcentaje,
    );
    atenciones.estado = atencionesApi.estado;

    return atenciones;
  }
}
