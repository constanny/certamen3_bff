# SansanSalud - BFF

Certamen 3 - Desarrollo Front-End.

Backend for Frontend desarrollado con NestJS y TypeScript
para la consulta de atenciones médicas desde una API
simulada mediante Mockoon.

## Tecnologías

- NestJS
- TypeScript
- Axios
- Mockoon

## Instalación

```bash
npm install
```

## Ejecución

### 1. Levantar Mockoon

Importar el archivo `sansansalud-mockoon.json` en Mockoon
Desktop e iniciar el servidor en el puerto 3001.

También se puede ejecutar mediante Mockoon CLI:

```bash
mockoon-cli start --data sansansalud-mockoon.json
```

### 2. Levantar el BFF

En una terminal independiente:

```bash
npm run start:dev
```

El BFF estará disponible en http://localhost:3000.

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /atenciones | Listado de atenciones médicas |
| GET | /atenciones/:id | Consulta de atención por ID |

## Códigos de respuesta

- 200: Consulta exitosa.
- 404: Atención médica no encontrada.
- 500: Servicio de atenciones no disponible.

## Verificación

```bash
npm run build
npm run lint
```

## Autor

Constanza Ulloa Ibacache
Universidad Técnica Federico Santa María
Sede Viña del Mar