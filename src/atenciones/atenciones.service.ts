import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import axios from 'axios';
import { AtencionApi } from '../dto/atencion-api';

@Injectable()
export class AtencionesService {
  private readonly apiUrl = process.env.API_URL ?? 'http://localhost:3001/api';

  async getAtenciones(): Promise<AtencionApi[]> {
    try {
      const response = await axios.get<AtencionApi[]>(
        `${this.apiUrl}/atenciones`,
      );
      return response.data;
    } catch (ex) {
      throw this.toHttpException(ex, false);
    }
  }

  async getAtencionById(id: string): Promise<AtencionApi> {
    try {
      const response = await axios.get<AtencionApi>(
        `${this.apiUrl}/atenciones/${encodeURIComponent(id)}`,
      );
      return response.data;
    } catch (ex) {
      throw this.toHttpException(ex, true);
    }
  }

  private toHttpException(ex: unknown, esDetalle: boolean): HttpException {
    if (esDetalle && axios.isAxiosError(ex) && ex.response?.status === 404) {
      return new NotFoundException('Atención médica no encontrada');
    }
    return new InternalServerErrorException(
      'Servicio de atenciones no disponible',
    );
  }
}
