# SGOA: Sistema de Gestión y Organización Académica

> **Última actualización:** 6 de diciembre de 2026

SGOA es un sistema académico integral desarrollado para la **Universidad Nacional Autónoma de Honduras (UNAH) en Campus Copán (CUROC) por la carrera de Ingeniería en Sistemas (IS)**. Permite administrar docentes, cursos, salones, períodos académicos, asignaciones, actividades complementarias, infraestructura, inventario y grados académicos (pregrado y posgrado), además de gestionar **planificaciones**, **reportes y analítica académica**.

## ¿Qué es SGOA?

Es una aplicación web con control de acceso por roles (`SUPER_ADMIN`, `DIRECCION`, `RRHH`, `COORDINADOR_AREA`, `DOCENTE`, `MONITOR`) que centraliza la operación académica de la universidad. Incluye el **monitoreo de cumplimiento de horarios** y un **modo offline** para el dashboard de monitoreo. El sistema está dividido en tres piezas: una aplicación web, una API REST y un módulo de planificación con IA que **actualmente está inutilizado**.

## Componentes

| Componente | Estado | Descripción |
| --- | --- | --- |
| `frontend` | Activo | Aplicación web (React) que consume la API REST. |
| `backend` | Activo | API REST (NestJS) y acceso a PostgreSQL mediante Prisma. |
| `planificador_ia` | **Inactivo** | Microservicio de optimización de horarios (FastAPI + OR-Tools). No forma parte del flujo actual. |

## Cómo está construido

El **frontend** es una SPA de React que se comunica con el **backend** por HTTP/JSON usando autenticación JWT. El backend expone una API REST versionada (`/api/v1`) y persiste la información en **PostgreSQL** a través de **Prisma ORM**. El frontend funciona también como PWA y cuenta con un modo offline acotado al dashboard de monitoreo.

```text
Frontend (React)  ──HTTP/JWT──▶  Backend (NestJS)  ──Prisma──▶  PostgreSQL
```

## Tecnologías

### Backend

- **NestJS 11** + TypeScript
- **Prisma ORM 7** + **PostgreSQL 17**
- **JWT + Passport** (access/refresh tokens) y **Argon2**
- **class-validator** y **Joi** para validación
- **Swagger** para documentación de la API
- **Cloudinary** (archivos), **Nodemailer** (correo), **xlsx-populate** (Excel)

### Frontend

- **React 19** + TypeScript 5.8 + **Vite 7**
- **TailwindCSS 4** + **Radix UI / shadcn**
- **TanStack Query 5** para datos y **CASL** para permisos
- **React Router 7**, **Axios**, **Formik + Zod**
- **PWA + Dexie/IndexedDB** (soporte offline), **jsPDF / ExcelJS** (exportaciones)

## Requisitos

- [Just](https://just.systems/) (task runner)
- Node.js 20+
- pnpm y npm
- Docker y Docker Compose

## Ejecución (solo `just`)

Todos los comandos se ejecutan desde la raíz del repositorio. `just` sin argumentos lista los comandos disponibles.

```bash
just setup    # Primera vez: crea .env, instala dependencias, levanta la BD, migra, siembra y activa hooks
just install  # Instala dependencias de backend y frontend
just dev      # Levanta la BD e inicia backend y frontend en modo desarrollo
```

Comandos de apoyo:

```bash
just db-setup   # Levanta PostgreSQL y aplica migraciones + seed
just db-up      # Levanta PostgreSQL y pgAdmin en Docker
just db-down    # Detiene los contenedores
just db-seed    # Ejecuta nuevamente el seeder
just hooks      # Instala los git hooks con Lefthook
```

Tras `just setup`, edita `backend/.env` y `frontend/.env` con tus valores reales antes de `just dev`.

**Servicios por defecto:**

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:9999`
- Documentación de la API (Swagger): `http://localhost:9999/api`

## Estructura del proyecto

```text
sgoa-app/
├── backend/            # API REST (NestJS + Prisma)
│   ├── prisma/         # Esquema, migraciones, seed y datos
│   └── src/modules/    # Módulos de la API
├── frontend/           # Aplicación web (React + Vite)
│   └── src/            # features, router, config, shared...
├── planificador_ia/    # Microservicio de IA (inactivo)
├── docs/               # Documentación adicional
├── justfile            # Comandos de desarrollo
└── README.md
```

## Variables de entorno

Las variables se generan desde `.env.example` (backend) y `.env.template` (frontend) al ejecutar `just setup`.

### Backend (`backend/.env`)

| Variable | Descripción |
| --- | --- |
| `PORT` | Puerto del servidor (por defecto `9999`). |
| `DATABASE_URL` | URL de conexión a PostgreSQL. |
| `AT_SECRET` / `RT_SECRET` | Claves de los tokens de acceso y refresco. |
| `COOKIE_KEY` | Clave para firmar cookies. |
| `FE_URL` | URL del frontend (CORS y cookies). |
| `CLOUDINARY_*` | Credenciales de Cloudinary. |
| `EMAIL`, `EMAIL_KEY`, `SMTP_HOST`, `SMTP_PORT` | Configuración de correo. |
| `SEED_ADMIN_NAME`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_CODE`, `SEED_ADMIN_PASSWORD` | Datos del usuario SUPER ADMIN inicial. |

### Frontend (`frontend/.env`)

| Variable | Descripción |
| --- | --- |
| `VITE_API_BASE_URL` | URL base de la API (por ejemplo `http://localhost:9999/api/v1`). |

## Documentación

- [Backend](./backend/README.md)
- [Frontend](./frontend/README.md)
- [Planificador IA (inactivo)](./planificador_ia/README.md)
- [Modo offline del monitor](./docs/offline-mode.md)
- [Seeder y usuarios de prueba](./docs/seeder/testing-users.md)

## Planificador IA

El módulo `planificador_ia` (FastAPI + Google OR-Tools) **está inutilizado actualmente**: no está integrado al flujo de la aplicación, no se levanta con `just` y su documentación se conserva únicamente como referencia.

## Participantes

| Nombre | GitHub |
| ------ | ------ |
| Anthony Miranda | [@AnthonyEMF](https://github.com/AnthonyEMF) |
| Carlos Su | [@CarlosSu02](https://github.com/CarlosSu02) |
| Erick Arita | [@erickArita](https://github.com/erickArita) |
| Emilzon Jeronimo | [@emilzonj](https://github.com/emilzonj) |
| Carlos Pineda | [@Pineda04](https://github.com/Pineda04) |
| Jorge Canales | [@JrgCanales](https://github.com/JrgCanales) |
| Lesvi Flores | [@Lesvi18](https://github.com/Lesvi18) |
| Paola Madrid | [@PaolaMad](https://github.com/PaolaMad) |
| Raúl Urquía | [@JRAUL19](https://github.com/JRAUL19) |
| Fredy Vasquez | [@FredyVasquez16](https://github.com/FredyVasquez16) |
| Gonzalo Monroy | [@MonroyMusic](https://github.com/MonroyMusic) |
| Cristian Gomez | [@CristianGmz7](https://github.com/CristianGmz7) |
| Ever Garcia | [@everjosue56](https://github.com/everjosue56) |
| Kenneth Galdamez | [@Kenneth-Galdamez](https://github.com/Kenneth-Galdamez) |
| Ana Henríquez | [@anyta58](https://github.com/anyta58) |
| Samael Garcia | [@SamaelGarcia](https://github.com/SamaelGarcia) |

> Proyecto desarrollado en la clase de **Tópicos Especiales y Avanzados** — II PAC 2025 & 2026.
