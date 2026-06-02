# Tienda Online - API REST con NestJS

Proyecto de practica para la asignatura TAW-251 Desarrollo Web Backend.
API REST para gestionar una tienda online con clientes, productos, categorias y ordenes de compra.

## Tecnologias

- **NestJS** - Framework Node.js
- **TypeORM** - ORM para TypeScript
- **PostgreSQL** - Base de datos relacional
- **class-validator** - Validacion de DTOs
- **Scalar** - Documentacion de API

## Requisitos

- Node.js 18+
- npm o yarn
- Docker y Docker Compose (opcional, para PostgreSQL)
- PostgreSQL 14+

## Instalacion

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd tienda-online-nestjs
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar la base de datos

#### Opcion A: Usar Docker (recomendado)

```bash
docker-compose up -d
```

Esto iniciara un contenedor PostgreSQL con la configuracion por defecto.

#### Opcion B: Usar PostgreSQL local

Asegurate de tener PostgreSQL instalado y crear una base de datos llamada `tienda_online`.

### 4. Configurar variables de entorno

Copia el archivo de ejemplo y ajusta las variables si es necesario:

```bash
cp .env.example .env
```

Por defecto, la configuracion apunta a:
- Host: localhost
- Puerto: 5432
- Usuario: postgres
- Password: postgres
- Base de datos: tienda_online

### 5. Ejecutar la aplicacion

#### Modo desarrollo (con hot-reload)

```bash
npm run start:dev
```

#### Modo produccion

```bash
npm run build
npm run start:prod
```

## Uso

### Documentacion de la API (Scalar)

Una vez iniciada la aplicacion, accede a la documentacion interactiva en:

```
http://localhost:3000/docs
```

### Endpoints disponibles

#### Clientes - `/clientes`
- `GET /clientes` - Listar todos los clientes
- `GET /clientes/:id` - Obtener un cliente por ID
- `POST /clientes` - Crear un cliente
- `PATCH /clientes/:id` - Actualizar un cliente
- `DELETE /clientes/:id` - Eliminar un cliente

#### Categorias - `/categorias`
- `GET /categorias` - Listar todas las categorias
- `GET /categorias/:id` - Obtener una categoria por ID (incluye productos)
- `POST /categorias` - Crear una categoria
- `PATCH /categorias/:id` - Actualizar una categoria
- `DELETE /categorias/:id` - Eliminar una categoria

#### Productos - `/productos`
- `GET /productos` - Listar todos los productos
- `GET /productos/:id` - Obtener un producto por ID (incluye categoria)
- `POST /productos` - Crear un producto
- `PATCH /productos/:id` - Actualizar un producto
- `DELETE /productos/:id` - Eliminar un producto

#### Ordenes - `/ordenes`
- `GET /ordenes` - Listar todas las ordenes
- `GET /ordenes/:id` - Obtener una orden por ID (incluye productos)
- `POST /ordenes` - Crear una orden
- `PATCH /ordenes/:id` - Actualizar el estado de una orden
- `DELETE /ordenes/:id` - Eliminar una orden

#### Orden-Producto - `/orden-producto`
- `GET /orden-producto` - Listar todas las relaciones orden-producto
- `GET /orden-producto/:id` - Obtener una relacion por ID
- `POST /orden-producto` - Agregar un producto a una orden
- `PATCH /orden-producto/:id` - Actualizar cantidad o precio unitario
- `DELETE /orden-producto/:id/productos/:productId` - Quitar un producto de la orden

## Ejecutar en GitHub Codespaces

1. Abre el repositorio en GitHub Codespaces
2. Espera a que se instalen las dependencias automaticamente
3. Inicia PostgreSQL con Docker:
   ```bash
   docker-compose up -d
   ```
4. Inicia la aplicacion:
   ```bash
   npm run start:dev
   ```
5. Abre el puerto 3000 en el navegador
6. Accede a `/docs` para ver la documentacion Scalar

## Arquitectura

El proyecto sigue el patron de N-capas:

```
Controller -> Service -> Repository (TypeORM)
```

Cada modulo tiene su propio controller, service y entity, siguiendo las mejores practicas de NestJS.

## Relaciones implementadas

| Tipo | Entidades | Descripcion |
|------|-----------|-------------|
| 1:N | Categoria -> Producto | Una categoria puede tener muchos productos |
| 1:N | Cliente -> Orden | Un cliente puede tener muchas ordenes |
| N:M | Orden <-> Producto | Una orden puede tener muchos productos y viceversa (tabla intermedia INCLUYE) |

## Licencia

[MIT](LICENSE)
