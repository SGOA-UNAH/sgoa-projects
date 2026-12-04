# Credenciales de Usuarios para Testing

## Seed de Prisma

El seeder de Prisma ya **no** crea usuarios de prueba por rol. Solo crea (o actualiza) un único usuario con rol `SUPER_ADMIN`, configurable mediante variables de entorno:

| Variable | Requerida | Descripción |
| --- | --- | --- |
| `SEED_ADMIN_NAME` | Sí | Nombre visible del usuario |
| `SEED_ADMIN_EMAIL` | No | Email del usuario; si está vacío se guarda `null` |
| `SEED_ADMIN_CODE` | Sí | Código único usado para iniciar sesión y como clave del `upsert` |
| `SEED_ADMIN_PASSWORD` | Sí | Contraseña en texto plano; el seeder la hashea con Argon2 |

Ejemplo de configuración en `backend/.env`:

```env
SEED_ADMIN_NAME=Super Admin
SEED_ADMIN_EMAIL=superadmin@example.com
SEED_ADMIN_CODE=00001
SEED_ADMIN_PASSWORD=cambiar_esta_clave
```

Al re-ejecutar el seed, el usuario se actualiza con los valores actuales de las variables de entorno (incluida la contraseña) y se le asigna únicamente el rol `SUPER_ADMIN`.

> Los usuarios de prueba anteriores (`admin@me.com`, `direccion@me.com`, `monitor@me.com`, etc.) ya no se crean. Si necesitas probar otros roles, créalos manualmente desde la gestión de usuarios con el SUPER ADMIN.

## Seed CUROC

Estos usuarios solo están disponibles al ejecutar el script `sql` con los datos institucionales de UNAH Campus Copán (CUROC).

| Correo | Contraseña | Rol |
| --- | --- | --- |
| `reyna.vega@unah.edu.hn` | `Temporal.12345` | `DIRECCION` |
| `psauceda@unah.edu.hn` | `Temporal.12345` | `COORDINADOR_AREA` & `DOCENTE` |
| `jilopez@unah.edu.hn` | `Temporal.12345` | `DOCENTE` |
