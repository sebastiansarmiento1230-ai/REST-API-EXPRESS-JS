# ControlLabs API - Guía 5

Proyecto REST con Express, TypeScript, PostgreSQL y Prisma ORM, construido siguiendo la guía SENA ADSO de capa de servicios y persistencia real.

## Estructura

- `server.ts`: inicia y cierra la API y la conexión a PostgreSQL.
- `src/app.ts`: configura Express y monta las rutas.
- `src/controllers/`: adapta HTTP al caso de uso.
- `src/services/`: contiene los casos de uso.
- `src/repositories/`: contrato y persistencia con Prisma.
- `src/middlewares/`: validación, logger y errores.
- `prisma/schema.prisma`: modelos y relaciones.
- `bd.sql`: crea tablas, restricciones e información inicial.

## Instalación

```powershell
npm install
Copy-Item .env.example .env
```

Edita `.env` y coloca la contraseña real de PostgreSQL.

## Base de datos

```powershell
psql -U postgres -c "CREATE DATABASE controllabs;"
psql -U postgres -d controllabs -f .\bd.sql
```

Si la base y las tablas ya existen, no ejecutes de nuevo `bd.sql` sin revisar primero su contenido.

## Prisma y ejecución

```powershell
npx prisma validate
npm run db:generate
npm run build
npm run dev
```

La API queda en `http://localhost:5000`.

## Pruebas

Primero consulta un UUID real:

```sql
SELECT id, nombre FROM rooms WHERE nombre = 'Sala 301';
SELECT id, nombre, rol FROM users;
```

Crear préstamo:

```http
POST http://localhost:5000/api/v1/loans
Content-Type: application/json

{
  "roomId": "UUID_REAL_DE_SALA_301",
  "instructorId": "c2eebc99-9c0b-4ef8-bb6d-6bb9bd380c33",
  "guardaId": "b1eebc99-9c0b-4ef8-bb6d-6bb9bd380b22",
  "numeroPc": 1
}
```

Después usa el `data.id` devuelto:

- `GET /api/v1/loans/search?roomId=UUID_REAL` → 200
- `GET /api/v1/loans/ID` → 200 o 404
- `PUT /api/v1/loans/ID/accept` → 200 la primera vez
- `PUT /api/v1/loans/ID/accept` → 409 la segunda vez
- `GET /api/v1/health` → 200

## Nota

La guía deja pendientes autenticación/autorización, validación de catálogos y trazabilidad individual de equipos. Esta versión conserva el alcance de la guía: préstamo con cantidad, persistencia PostgreSQL y transición de aceptación.
