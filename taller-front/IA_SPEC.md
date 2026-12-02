# IA Spec — Arquitectura Base React + MUI + Bootstrap

Este documento define la especificación técnica y estructural base de este proyecto para que un agente de IA (o desarrollador) pueda replicar exactamente la misma arquitectura, convenciones y configuración en nuevos proyectos cambiando únicamente el dominio de negocio.

---

## 1. Stack Tecnológico

| Capa | Tecnología | Versión base | Uso |
| :--- | :--- | :--- | :--- |
| Bundler | Vite | `^8.3.0` | Entorno de desarrollo y build |
| Framework UI | React + React DOM | `^19.2.8` | Componentes funcionales (JSX, sin TypeScript) |
| Librería de Componentes | Material UI (`@mui/material`) | `^9.4.0` | Todos los componentes visuales y formularios |
| Motor de Estilos MUI | `@emotion/react`, `@emotion/styled` | `^11.14.x` | Peer dependencies requeridas por MUI |
| Tipografía | `@fontsource/roboto` | `^5.3.0` | Fuente Roboto (pesos 300, 400, 500, 700) |
| Iconos y Fechas (opcionales) | `@mui/icons-material`, `@mui/x-date-pickers`, `dayjs` | `^9.x` / `^1.11.x` | Iconografía y selectores de fecha |
| Layout y Utilidades CSS | Bootstrap | `^5.3.8` | **Solo** reboot, grid y utilities (ver §4) |
| Enrutamiento (disponible) | `react-router-dom` | `^7.18.7` | Listo para escalar a múltiples vistas |
| Linter | ESLint (Flat Config) | `^10.10.0` | `react-hooks` + `react-refresh` |

- **Formato de módulos**: ESM (`"type": "module"` en `package.json`).
- **Lenguaje**: JavaScript moderno (`.js` / `.jsx`).

---

## 2. Estructura de Directorios

```text
<proyecto>/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                       # Punto de entrada (StrictMode + index.css + App)
    ├── index.css                      # Imports globales de Bootstrap parcial + Roboto
    ├── App.jsx                        # Composición de Layout + Container principal
    ├── assets/                        # Recursos estáticos (imágenes, SVGs)
    ├── layouts/
    │   └── Navbar.jsx                 # Barra de navegación superior (MUI AppBar)
    ├── containers/
    │   └── <Entidad>Container.jsx     # Estado, handlers CRUD y layout Bootstrap
    └── components/
        ├── <Entidad>Form.jsx          # Formulario controlado (MUI Card + inputs)
        └── <Entidad>View.jsx          # Tabla / vista de listado (MUI Card + Table)
```

> **Convención de reemplazo**: Al replicar en un nuevo proyecto, sustituye `<Entidad>` por el nombre en PascalCase del dominio (ej. `ProductoContainer.jsx`, `ProductoForm.jsx`, `ProductoView.jsx`).

---

## 3. Dependencias y Scripts (`package.json`)

```json
{
  "name": "<nombre-proyecto>",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "@emotion/react": "^11.14.0",
    "@emotion/styled": "^11.14.1",
    "@fontsource/roboto": "^5.3.0",
    "@mui/icons-material": "^9.4.0",
    "@mui/material": "^9.4.0",
    "@mui/x-date-pickers": "^9.15.0",
    "bootstrap": "^5.3.8",
    "dayjs": "^1.11.23",
    "react": "^19.2.8",
    "react-dom": "^19.2.8",
    "react-router-dom": "^7.18.7"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/react": "^19.2.18",
    "@types/react-dom": "^19.2.7",
    "@vitejs/plugin-react": "^6.1.1",
    "eslint": "^10.10.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.6",
    "globals": "^17.12.0",
    "vite": "^8.3.0"
  }
}
```

---

## 4. Regla Crítica de Estilos: Coexistencia MUI + Bootstrap

Para evitar colisiones entre los estilos de componentes de Bootstrap y Material UI, **NO** se debe importar `bootstrap/dist/css/bootstrap.min.css`.

En `src/index.css` se importan **únicamente** los módulos de reset, tipografía, grilla y utilidades, en este orden exacto:

```css
@import 'bootstrap/dist/css/bootstrap-reboot.min.css';
@import '@fontsource/roboto/300.css';
@import '@fontsource/roboto/400.css';
@import '@fontsource/roboto/500.css';
@import '@fontsource/roboto/700.css';
@import 'bootstrap/dist/css/bootstrap-grid.min.css';
@import 'bootstrap/dist/css/bootstrap-utilities.min.css';
```

### Separación de responsabilidades
- **Bootstrap** se usa **exclusivamente** para:
  - Estructura responsiva: `container`, `row`, `col-12`, `col-md-6`, `col-lg-5`, `justify-content-center`.
  - Espaciado y utilidades: `mt-2`, `mt-4`, `mb-4`, etc.
- **Material UI (MUI)** se usa **exclusivamente** para:
  - Todos los elementos de interfaz: `AppBar`, `Toolbar`, `Box`, `Card`, `CardHeader`, `CardContent`, `Typography`, `TextField`, `FormControl`, `FormLabel`, `RadioGroup`, `Radio`, `FormControlLabel`, `InputLabel`, `Select`, `MenuItem`, `Slider`, `Rating`, `Button`, `Table`, `TableHead`, `TableBody`, `TableRow`, `TableCell`, `Chip`.

---

## 5. Patrón Arquitectónico (Container / Presentational)

### 5.1. Punto de Entrada (`src/main.jsx` y `src/App.jsx`)
- `src/main.jsx`: Monta `<App />` dentro de `<StrictMode>` e importa `./index.css`.
- `src/App.jsx`: Renderiza un fragmento `<>` con `<Navbar />` arriba y `<EntidadContainer />` debajo.

```jsx
import EntidadContainer from "./containers/EntidadContainer";
import Navbar from "./layouts/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <EntidadContainer />
    </>
  );
}

export default App;
```

### 5.2. Layout (`src/layouts/Navbar.jsx`)
- Encabezado superior usando `Box` (`flexGrow: 1`), `AppBar` (`position="static"`), `Toolbar` y `Typography` (`variant="h6"`, `component="div"`).
- Título principal a la izquierda (`sx={{ flexGrow: 1 }}`) y subtítulo/eslogan a la derecha.

### 5.3. Container (`src/containers/<Entidad>Container.jsx`)
- **Responsabilidad**: Dueño del estado de la colección (`useState([])`) y de los handlers de mutación (`handleCreate`, `handleEliminar`, etc.).
- **Layout**: Usa grilla de Bootstrap (`container mt-4`) con dos filas centradas:
  1. Fila superior (`row justify-content-center mb-4` → `col-md-6 col-lg-5`): aloja `<EntidadForm />`.
  2. Fila inferior (`row justify-content-center` → `col-12`): aloja `<EntidadView />`.
- **Flujo de datos**: Unidireccional (props hacia abajo, callbacks hacia arriba).

### 5.4. Formulario (`src/components/<Entidad>Form.jsx`)
- **Props**: Recibe callback con valor por defecto defensivo: `{ onCreate<Entidad> = () => {} }`.
- **Estado**: Un `useState` por cada campo controlado del formulario.
- **Opciones estáticas**: Definidas como arreglos `{ value, label }` mapeados dinámicamente en `RadioGroup` o `Select`/`MenuItem`.
- **Contenedor visual**: `<Card raised>` con `<CardHeader title="..." />` y `<CardContent>`.
- **Espaciado interno**: Cada campo envuelto en `<div className="mt-2">`.
- **Envío**: El botón `<Button variant="contained" onClick={...}>` invoca el callback con el objeto construido y resetea todos los campos a su valor inicial (cuidando mantener el mismo tipo de dato inicial al resetear, p. ej. `1` para valores numéricos).

### 5.5. Vista / Tabla (`src/components/<Entidad>View.jsx`)
- **Props**: `{ items = [], onEliminar }`.
- **Contenedor visual**: `<Card elevation={3}>` con `<CardHeader title="..." />` y `<CardContent>`.
- **Estado vacío**: Si `items.length === 0`, muestra `<Typography variant="body2" color="text.secondary" align="center">`.
- **Tabla**: `<Table>` de MUI con encabezados generados desde un arreglo `campos`, filas con `key={item.id ?? index}`, badges con `<Chip size="small" />` y acciones con `<Button variant="outlined" color="error" size="small" />`.

---

## 6. Configuración de Herramientas

### `vite.config.js`
```js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
})
```

### `eslint.config.js`
- Flat config de ESLint 10 ignorando `dist`.
- Aplica `js.configs.recommended`, `reactHooks.configs.flat.recommended` y `reactRefresh.configs.vite` sobre `**/*.{js,jsx}` con `globals.browser` y `ecmaFeatures: { jsx: true }`.

---

## 7. Guía de Replicación para Agentes de IA

Cuando se te pida crear un nuevo proyecto basado en esta especificación:

1. **Inicializar** el proyecto con Vite + React (JSX) e instalar las dependencias de la sección §3.
2. **Configurar** `src/index.css` con los imports parciales de Bootstrap y `@fontsource/roboto` exactamente como en §4.
3. **Crear** `src/layouts/Navbar.jsx` con el título y color temático del nuevo dominio.
4. **Crear** `src/containers/<Entidad>Container.jsx` con el estado principal, handlers CRUD y la grilla Bootstrap (`container` / `row` / `col-*`).
5. **Crear** `src/components/<Entidad>Form.jsx` usando exclusivamente componentes MUI dentro de `<Card raised>` y `div.mt-2` para espaciado.
6. **Crear** `src/components/<Entidad>View.jsx` usando `<Card elevation={3}>`, manejo de estado vacío y `<Table>` de MUI.
7. **Conectar** todo en `src/App.jsx` y verificar que `npm run lint` y `npm run build` pasen sin errores.
