import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import axios, { AxiosError } from 'axios';
import { AtencionesService } from './atenciones.service';

const errorHttp = (status: number): AxiosError =>
  new AxiosError('error', 'ERR_BAD_RESPONSE', undefined, undefined, {
    status,
    data: {},
  } as any);

describe('AtencionesService', () => {
  let service: AtencionesService;

  beforeEach(() => {
    service = new AtencionesService();
    jest.restoreAllMocks();
  });

  it('devuelve el listado desde la API externa', async () => {
    jest.spyOn(axios, 'get').mockResolvedValue({ data: [{ id: 'AT-101' }] });

    await expect(service.getAtenciones()).resolves.toEqual([{ id: 'AT-101' }]);
  });

  it('lanza 500 cuando la API externa no responde', async () => {
    jest
      .spyOn(axios, 'get')
      .mockRejectedValue(new AxiosError('ECONNREFUSED'));

    await expect(service.getAtenciones()).rejects.toThrow(
      InternalServerErrorException,
    );
  });

  it('lanza 404 cuando el id no existe en la API externa', async () => {
    jest.spyOn(axios, 'get').mockRejectedValue(errorHttp(404));

    await expect(service.getAtencionById('AT-999')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('lanza 500 cuando la API externa responde 500', async () => {
    jest.spyOn(axios, 'get').mockRejectedValue(errorHttp(500));

    await expect(service.getAtencionById('AT-101')).rejects.toThrow(
      InternalServerErrorException,
    );
  });
});
