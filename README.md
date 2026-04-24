# Task API

API REST de Gestión de Tareas con autenticación JWT, Express y Prisma.

## 🚀 Características

- ✅ CRUD completo de tareas
- ✅ Autenticación JWT
- ✅ Base de datos PostgreSQL con Prisma ORM
- ✅ Validación con Zod
- ✅ Documentación Swagger/OpenAPI
- ✅ Rate limiting
- ✅ Dockerizable

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **ORM:** Prisma
- **Database:** PostgreSQL
- **Auth:** JWT + bcryptjs
- **Validation:** Zod
- **Docs:** Swagger UI

## 📋 Endpoints

### Auth
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/auth/register` | Registrar usuario |
| POST | `/api/auth/login` | Iniciar sesión |
| GET | `/api/auth/me` | Obtener usuario actual |

### Tasks
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/tasks` | Listar tareas (con filtros) |
| GET | `/api/tasks/:id` | Obtener tarea por ID |
| POST | `/api/tasks` | Crear tarea |
| PUT | `/api/tasks/:id` | Actualizar tarea |
| DELETE | `/api/tasks/:id` | Eliminar tarea |
| PATCH | `/api/tasks/:id/toggle` | Cambiar estado completado |

### Users
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/users/profile` | Obtener perfil |
| PUT | `/api/users/profile` | Actualizar perfil |
| GET | `/api/users/stats` | Obtener estadísticas |

## 🐳 Docker

```bash
# Build
docker build -t task-api .

# Run
docker run -p 3000:3000 task-api
```

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Generar cliente Prisma
npx prisma generate

# Ejecutar migraciones
npx prisma migrate dev

# Iniciar servidor
npm run dev
```

## 📚 Documentación

Accede a `http://localhost:3000/api-docs` después de iniciar el servidor.

## 👤 Autor

**Cbrito475** - https://github.com/Cbrito475