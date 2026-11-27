import { Atencion } from '../dto/atencion';
import { AtencionApi } from '../dto/atencion-api';

export class AtencionesMapper {
  public toAtencion(atencionApi: AtencionApi): Atencion {
    const atencion = new Atencion();
    atencion.id = atencionApi?.id;
    atencion.paciente = this.nombreAbreviado(
      atencionApi?.pacienteNombre,
      atencionApi?.pacienteApellido,
    );
    atencion.medico = this.nombreAbreviado(
      atencionApi?.medicoNombre,
      atencionApi?.medicoApellido,
    );
    atencion.especialidad = atencionApi?.especialidad?.toLowerCase();
    atencion.fechaHora = atencionApi?.fechaHora;
    atencion.prevision = atencionApi?.prevision;
    atencion.copago = this.calcularCopago(
      atencionApi?.valorConsulta,
      atencionApi?.prevision,
    );
    atencion.estado = atencionApi?.estado;

    return atencion;
  }

  private nombreAbreviado(nombre: string, apellido: string): string {
    return `${nombre?.charAt(0)}. ${apellido}`;
  }

  private calcularCopago(valor: number, prevision: string): number | null {
    switch (prevision) {
      case 'FONASA':
        return Math.round(valor * 0.2);
      case 'ISAPRE':
        return Math.round(valor * 0.3);
      case 'PARTICULAR':
        return valor;
      default:
        return null;
    }
  }
}
