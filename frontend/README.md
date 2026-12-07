# SGOA: Frontend (Web)

> **Última actualización:** 6 de diciembre de 2026

Aplicación web del Sistema de Gestión y Organización Académica (SGOA) para la UNAH Campus Copán (CUROC). Ofrece una interfaz por roles para administrar la operación académica y de infraestructura.

## Tecnologías

- **React 19** + TypeScript 5.8 + **Vite 7**
- **TailwindCSS 4** + **Radix UI / shadcn**
- **TanStack Query 5** para datos y **CASL** para permisos
- **React Router 7**, **Axios**, **Formik + Zod**
- **PWA + Dexie/IndexedDB** para soporte offline
- **jsPDF / ExcelJS** para exportaciones

## Módulos implementados

- `auth` — inicio de sesión, recuperación y cambio de contraseña.
- `dashboard` — paneles para autoridades, coordinadores, docentes y monitoreo.
- `academic` — cursos, períodos, planificaciones y reportes.
- `admin` — usuarios, departamentos, facultades, grados, cargos y roles.
- `infrastructure` — centros, edificios y salones.
- `inventory` — equipos de cómputo, aires acondicionados y pizarras digitales.
- `analytics` — analítica académica.
- `others` — inicio, ayuda y catálogo.

## Rutas principales

| Ruta | Descripción |
| --- | --- |
| `/auth/*` | Autenticación |
| `/home` | Página principal |
| `/help` | Ayuda |
| `/catalog` | Catálogo |
| `/dashboard/authorities` | Panel de autoridades |
| `/dashboard/coordinator/:centerDepartmentId` | Panel de coordinación |
| `/dashboard/teacher` | Panel docente |
| `/dashboard/monitor` | Panel de monitoreo (modo offline) |
| `/analytics/*` | Analítica |
| `/academic/planifications/*` | Planificaciones |
| `/academic/reports/*` | Reportes |
| `/admin/*` | Administración (usuarios, roles, grados, cargos, etc.) |
| `/infrastructure/*` | Centros, edificios y salones |
| `/inventory/*` | Inventario |

## Puesta en marcha (solo `just`)

Ejecuta los comandos desde la **raíz del repositorio**:

```bash
just setup    # Primera vez: crea .env, instala dependencias, levanta la BD, migra, siembra y activa hooks
just install  # Instala dependencias de backend y frontend
just dev      # Levanta la BD e inicia backend y frontend en modo desarrollo
```

La aplicación queda disponible en `http://localhost:5173` y consume la API en `http://localhost:9999/api/v1`.

## Variables de entorno

| Variable | Descripción |
| --- | --- |
| `VITE_API_BASE_URL` | URL base de la API (por ejemplo `http://localhost:9999/api/v1`). |

## Estructura

```text
frontend/src/
├── config/      # Configuración, Axios, CASL y providers
├── features/    # Módulos por funcionalidad (auth, admin, academic, inventory...)
├── router/      # Rutas y protección por permisos
├── shared/      # Componentes, hooks y utilidades compartidas
└── main.tsx     # Punto de entrada
```

## Participantes

- Carlos Su [@CarlosSu02](https://github.com/CarlosSu02)
- Jorge Canales [@JrgCanales](https://github.com/JrgCanales)
- Lesvi Flores [@Lesvi18](https://github.com/Lesvi18)
- Paola Madrid [@PaolaMad](https://github.com/PaolaMad)
- Raúl Urquía [@JRAUL19](https://github.com/JRAUL19)
- Fredy Vasquez [@FredyVasquez16](https://github.com/FredyVasquez16)
