# SGOA: Backend (API REST)

> **Última actualización:** 6 de diciembre de 2026

API REST del Sistema de Gestión y Organización Académica (SGOA), encargada de la lógica de negocio, la autenticación y el acceso a la base de datos para la UNAH Campus Copán (CUROC).

## Tecnologías

- **NestJS 11** + TypeScript
- **Prisma ORM 7** + **PostgreSQL 17**
- **JWT + Passport** (access/refresh tokens) y **Argon2**
- **class-validator** y **Joi** para validación
- **Swagger** para documentación interactiva de la API
- **Cloudinary** (archivos), **Nodemailer** (correo) y **xlsx-populate** (Excel)

## Módulos principales

El código vive en `src/modules/`. Entre los módulos más relevantes:

- `auth` y `users` — autenticación, sesiones y gestión de usuarios.
- `teachers`, `teachers-config`, `teachers-degrees` — docentes, categorías, cargos, grados y posgrados.
- `centers` — centros, facultades y departamentos.
- `course-classrooms` y `teaching-assignment` — cursos, salones, períodos y asignaciones.
- `complementary-activities` — actividades complementarias y sus medios de verificación.
- `infraestructure` — edificios, salones y equipamiento.
- `inventory` — equipos de cómputo, aires acondicionados y pizarras digitales.
- `excel-files` y `analytics` — exportaciones y reportes.
- `mail`, `cloudinary` y `monitor` — servicios de apoyo.
- `planificator-ai` — integración con el planificador (módulo inactivo).

## Puesta en marcha (solo `just`)

Ejecuta los comandos desde la **raíz del repositorio**:

```bash
just setup    # Primera vez: crea .env, instala dependencias, levanta la BD, migra, siembra y activa hooks
just install  # Instala dependencias y regenera el cliente de Prisma
just dev      # Levanta la BD e inicia el backend en modo desarrollo
```

Comandos de apoyo:

```bash
just db-setup   # Levanta PostgreSQL y aplica migraciones + seed
just db-up      # Levanta PostgreSQL y pgAdmin en Docker
just db-down    # Detiene los contenedores
just db-seed    # Ejecuta nuevamente el seeder
```

Recuerda editar `backend/.env` (generado desde `.env.example`) con tus valores reales tras `just setup`.

## API y documentación

- La API se publica bajo el prefijo global `/api/v1`.
- Swagger está disponible en `http://localhost:9999/api` con el servidor en marcha.
- La autenticación usa JWT enviado como `Bearer` en el header `Authorization`.

## Base de datos y seed

Prisma administra el esquema, las migraciones y el cliente generado. El seeder (`prisma/seed.ts`) carga roles, catálogos y un usuario **SUPER ADMIN** configurable mediante las variables `SEED_ADMIN_*` del `.env`.

```bash
just db-setup   # Aplica migraciones y ejecuta el seed
just db-seed    # Vuelve a ejecutar solo el seed
```

## Estructura

```text
backend/
├── prisma/            # schema.prisma, migraciones, seed y datos
├── src/
│   ├── modules/       # Módulos de la API
│   ├── config/        # Configuración y variables de entorno
│   └── main.ts        # Arranque, Swagger, CORS y prefijo global
└── compose/           # Servicios Docker (PostgreSQL, pgAdmin, Nginx)
```

## Participantes

| Nombre | GitHub |
| ------ | ------ |
| Carlos Su | [@CarlosSu02](https://github.com/CarlosSu02) |
| Jorge Canales | [@JrgCanales](https://github.com/JrgCanales) |
| Lesvi Flores | [@Lesvi18](https://github.com/Lesvi18) |
| Paola Madrid | [@PaolaMad](https://github.com/PaolaMad) |
| Raúl Urquía | [@JRAUL19](https://github.com/JRAUL19) |
| Fredy Vasquez | [@FredyVasquez16](https://github.com/FredyVasquez16) |
