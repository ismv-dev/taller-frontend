# Taller de Desarrollo Frontend & Backend for Frontend (BFF)

Implementación del **Caso 3: Últimos Sismos en Chile (Gael Cloud / Centro Sismológico Nacional)** mediante una arquitectura desacoplada compuesta por un BFF en NestJS y un cliente SPA en React 19 + Material UI.

## Integrantes

- **Integrante 1:** Ismael Galindo

## Arquitectura

```text
[ Cliente Web / React 19 + MUI ]
        │               ▲
  GET /api/sismos   SismosResponseDto
        ▼               │
[ Capa BFF / NestJS + Axios + Dayjs ]
        │               ▲
  GET /sismos       SismoApiDto[]
        ▼               │
[ API Gael Cloud (CSN Chile) ]
```

### Estructura del BFF (`taller-bff`)

- `src/dto/sismos-api.dto.ts`: Tipado de la respuesta cruda de Gael Cloud.
- `src/dto/sismos-client.dto.ts`: Contrato limpio y tipado para el frontend.
- `src/mapper/sismos.mapper.ts`: Transformación con Dayjs en huso horario de Chile (`America/Santiago`), tiempo transcurrido, clasificación de severidad (`Leve`, `Moderado`, `Fuerte`) y normalización visual (1 a 5).
- `src/sismos/sismos.service.ts`: Consumo HTTP con Axios y fallback resiliente estructurado ante fallos de la API externa.
- `src/sismos/sismos.controller.ts`: Controlador REST en `GET /api/sismos`.

### Estructura del Frontend (`taller-front`)

- `src/services/bffClient.js`: Cliente Axios que consulta exclusivamente al BFF.
- `src/context/DataContext.jsx`: Patrón Provider (Context API) con estado global y recarga.
- `src/components/`: Componentes presentacionales (`NavigationBar.jsx`, `DataCard.jsx`, `DataTable.jsx`, `DataDetailDialog.jsx`).
- `src/containers/`: Componentes contenedores (`HomeContainer.jsx`, `ImplementationContainer.jsx`).
- `src/App.jsx` y `src/main.jsx`: Enrutamiento (`/` y `/implementacion`), tema Material UI, tipografía Roboto y grilla/utilidades de Bootstrap.

## Instrucciones de Ejecución

### 1. Ejecutar el BFF (`taller-bff`)

```bash
cd taller-bff
npm install
npm run start:dev
```

El servicio queda disponible en `http://localhost:3000/api/sismos`.

### 2. Ejecutar el Frontend (`taller-front`)

```bash
cd taller-front
npm install
npm run dev
```

Abrir en el navegador la URL indicada por Vite (por defecto `http://localhost:5173`).

Opcionalmente, se puede configurar la URL del BFF mediante la variable de entorno `VITE_BFF_URL` en `taller-front/.env`.
