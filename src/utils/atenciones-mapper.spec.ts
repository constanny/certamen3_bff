import { AtencionApi } from '../dto/atencion-api';
import { AtencionesMapper } from './atenciones-mapper';

const crearApi = (overrides: Partial<AtencionApi> = {}): AtencionApi =>
  Object.assign(new AtencionApi(), {
    id: 'AT-101',
    pacienteRut: '19876543-2',
    pacienteNombre: 'Constanza',
    pacienteApellido: 'Valenzuela',
    medicoNombre: 'Roberto',
    medicoApellido: 'Munoz',
    especialidad: 'CARDIOLOGIA',
    fechaHora: '2026-12-01T09:30:00Z',
    prevision: 'FONASA',
    valorConsulta: 45000,
    estado: 'CONFIRMADA',
    boxAtencion: 'Box 304 - Piso 3',
    observacionesInternas: 'Paciente con antecedentes de hipertensión arterial',
    sucursal: 'Clínica Viña del Mar',
    codigoArancelario: 'CARD-01-FON',
    ...overrides,
  });

describe('AtencionesMapper', () => {
  const mapper = new AtencionesMapper();

  it('abrevia nombres de paciente y médico como inicial, punto y apellido', () => {
    const atencion = mapper.toAtencion(crearApi());

    expect(atencion.paciente).toBe('C. Valenzuela');
    expect(atencion.medico).toBe('R. Munoz');
  });

  it('normaliza la especialidad a minúsculas', () => {
    expect(mapper.toAtencion(crearApi()).especialidad).toBe('cardiologia');
  });

  it.each([
    ['FONASA', 45000, 9000],
    ['ISAPRE', 60000, 18000],
    ['PARTICULAR', 50000, 50000],
  ])('calcula copago para %s', (prevision, valor, esperado) => {
    const atencion = mapper.toAtencion(
      crearApi({ prevision, valorConsulta: valor }),
    );

    expect(atencion.copago).toBe(esperado);
  });

  it('devuelve copago null para una previsión desconocida', () => {
    expect(
      mapper.toAtencion(crearApi({ prevision: 'OTRA' })).copago,
    ).toBeNull();
  });

  it('no expone campos internos del hospital ni el valor total', () => {
    const atencion = mapper.toAtencion(crearApi());

    for (const campo of [
      'pacienteRut',
      'boxAtencion',
      'observacionesInternas',
      'sucursal',
      'codigoArancelario',
      'valorConsulta',
    ]) {
      expect(atencion).not.toHaveProperty(campo);
    }
  });
});
