# API Documentation - Tienda Online Backend

## Información General

**Base URL:** `http://localhost:3000/api`

**Tecnologías:**
- Node.js + Express.js
- MongoDB + Mongoose
- JWT para autenticación
- bcryptjs para encriptación de contraseñas

---

## Autenticación

La API utiliza JWT (JSON Web Tokens) para autenticación. Las rutas protegidas requieren un token válido en el header `Authorization`.

### Header de Autenticación
```
Authorization: Bearer <tu_token_jwt>
```

### Roles de Usuario
- `cliente`: Usuario normal (default)
- `admin`: Administrador con permisos especiales

---

## Endpoints

### 1. Usuarios (`/api/usuarios`)

#### 1.1. Registro de Usuario
**POST** `/api/usuarios/registro`

**Acceso:** Público

**Request Body:**
```json
{
  "nombre": "Juan",
  "apellido": "Pérez",
  "email": "juan@example.com",
  "password": "123456",
  "telefono": "5551234567",
  "direccion": "Calle Principal 123"
}
```

**Campos:**
- `nombre` (string, requerido, máx 50 caracteres)
- `apellido` (string, opcional, máx 50 caracteres)
- `email` (string, requerido, único, email válido)
- `password` (string, requerido, mínimo 6 caracteres)
- `telefono` (string, opcional)
- `direccion` (string, opcional)

**Response (201 Created):**
```json
{
  "_id": "676d7f2e8a0c123456789abc",
  "nombre": "Juan",
  "apellido": "Pérez",
  "email": "juan@example.com",
  "rol": "cliente",
  "activo": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "createdAt": "2026-01-08T10:30:00.000Z"
}
```

---

#### 1.2. Login de Usuario
**POST** `/api/usuarios/login`

**Acceso:** Público

**Request Body:**
```json
{
  "email": "juan@example.com",
  "password": "123456"
}
```

**Response (200 OK):**
```json
{
  "_id": "676d7f2e8a0c123456789abc",
  "nombre": "Juan",
  "apellido": "Pérez",
  "email": "juan@example.com",
  "rol": "cliente",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "ultimoAcceso": "2026-01-08T10:35:00.000Z"
}
```

**Errores comunes:**
- `400`: "El email es requerido" / "La contraseña es requerida"
- `401`: "Credenciales inválidas"
- `403`: "Usuario inactivo"

---

#### 1.3. Obtener Perfil
**GET** `/api/usuarios/perfil`

**Acceso:** Privado (requiere token)

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "_id": "676d7f2e8a0c123456789abc",
  "nombre": "Juan",
  "apellido": "Pérez",
  "email": "juan@example.com",
  "rol": "cliente",
  "telefono": "5551234567",
  "direccion": {
    "calle": "Calle Principal 123",
    "ciudad": "Ciudad de México",
    "estado": "CDMX",
    "codigoPostal": "01000",
    "pais": "México"
  },
  "activo": true,
  "ultimoAcceso": "2026-01-08T10:35:00.000Z",
  "createdAt": "2026-01-08T10:30:00.000Z"
}
```

---

#### 1.4. Actualizar Perfil
**PUT** `/api/usuarios/perfil`

**Acceso:** Privado (requiere token)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body (todos los campos opcionales):**
```json
{
  "nombre": "Juan Carlos",
  "apellido": "Pérez García",
  "email": "juancarlos@example.com",
  "password": "nuevaContraseña123",
  "telefono": "5559876543",
  "direccion": "Nueva Dirección 456"
}
```

**Response (200 OK):**
```json
{
  "_id": "676d7f2e8a0c123456789abc",
  "nombre": "Juan Carlos",
  "apellido": "Pérez García",
  "email": "juancarlos@example.com",
  "telefono": "5559876543",
  "direccion": "Nueva Dirección 456",
  "updatedAt": "2026-01-08T10:40:00.000Z"
}
```

---

### 2. Productos (`/api/productos`)

#### 2.1. Obtener Todos los Productos
**GET** `/api/productos`

**Acceso:** Público

**Query Parameters (todos opcionales):**
- `page` (number): Número de página (default: 1)
- `limit` (number): Productos por página (default: 12)
- `categoria` (string): Filtrar por categoría
- `buscar` (string): Buscar en nombre o descripción
- `precioMin` (number): Precio mínimo
- `precioMax` (number): Precio máximo
- `marca` (string): Filtrar por marca
- `ordenar` (string): Ordenar resultados
  - `precio_asc`: Precio ascendente
  - `precio_desc`: Precio descendente
  - `nombre_asc`: Nombre A-Z
  - `nombre_desc`: Nombre Z-A
  - `nuevo`: Más nuevos primero
  - `popular`: Más populares

**Ejemplos de URLs:**
```
GET /api/productos
GET /api/productos?page=2&limit=20
GET /api/productos?categoria=Electrónica&ordenar=precio_asc
GET /api/productos?buscar=laptop&precioMin=5000&precioMax=15000
GET /api/productos?marca=Samsung&ordenar=popular
```

**Response (200 OK):**
```json
{
  "productos": [
    {
      "_id": "676d7f2e8a0c123456789def",
      "nombre": "Laptop HP Pavilion",
      "descripcion": "Laptop con procesador Intel i5, 8GB RAM, 256GB SSD",
      "precio": 12999,
      "precioAnterior": 15999,
      "imagen": "https://example.com/laptop.jpg",
      "imagenes": ["https://example.com/laptop1.jpg", "https://example.com/laptop2.jpg"],
      "categoria": "Electrónica",
      "marca": "HP",
      "stock": 15,
      "activo": true,
      "valoracion": 4.5,
      "numReviews": 23,
      "disponible": true,
      "tieneDescuento": true,
      "createdAt": "2026-01-05T08:00:00.000Z"
    }
  ],
  "paginaActual": 1,
  "totalPaginas": 5,
  "totalProductos": 58,
  "productosPorPagina": 12
}
```

---

#### 2.2. Obtener Producto por ID
**GET** `/api/productos/:id`

**Acceso:** Público

**Ejemplo:**
```
GET /api/productos/676d7f2e8a0c123456789def
```

**Response (200 OK):**
```json
{
  "_id": "676d7f2e8a0c123456789def",
  "nombre": "Laptop HP Pavilion",
  "descripcion": "Laptop con procesador Intel i5, 8GB RAM, 256GB SSD",
  "precio": 12999,
  "precioAnterior": 15999,
  "imagen": "https://example.com/laptop.jpg",
  "imagenes": ["https://example.com/laptop1.jpg", "https://example.com/laptop2.jpg"],
  "categoria": "Electrónica",
  "marca": "HP",
  "stock": 15,
  "activo": true,
  "valoracion": 4.5,
  "numReviews": 23,
  "disponible": true,
  "tieneDescuento": true,
  "createdAt": "2026-01-05T08:00:00.000Z",
  "updatedAt": "2026-01-08T09:15:00.000Z"
}
```

**Errores:**
- `404`: "Producto no encontrado"

---

#### 2.3. Obtener Categorías
**GET** `/api/productos/categorias`

**Acceso:** Público

**Response (200 OK):**
```json
[
  "Electrónica",
  "Ropa",
  "Hogar",
  "Deportes",
  "Juguetes",
  "Libros"
]
```

---

#### 2.4. Obtener Marcas
**GET** `/api/productos/marcas`

**Acceso:** Público

**Response (200 OK):**
```json
[
  "Samsung",
  "HP",
  "Sony",
  "Nike",
  "Adidas",
  "Apple"
]
```

---

#### 2.5. Crear Producto (Admin)
**POST** `/api/productos`

**Acceso:** Privado (solo Admin)

**Headers:**
```
Authorization: Bearer <token_admin>
```

**Request Body:**
```json
{
  "nombre": "iPhone 15 Pro",
  "descripcion": "Smartphone Apple con chip A17 Pro, cámara de 48MP",
  "precio": 25999,
  "precioAnterior": 29999,
  "imagen": "https://example.com/iphone15.jpg",
  "imagenes": [
    "https://example.com/iphone15-1.jpg",
    "https://example.com/iphone15-2.jpg"
  ],
  "categoria": "Electrónica",
  "marca": "Apple",
  "stock": 50
}
```

**Campos:**
- `nombre` (string, requerido, máx 100 caracteres)
- `descripcion` (string, requerido, máx 1000 caracteres)
- `precio` (number, requerido, >= 0)
- `precioAnterior` (number, opcional, >= 0)
- `imagen` (string, URL)
- `imagenes` (array de strings, URLs)
- `categoria` (enum requerido): "Electrónica", "Ropa", "Hogar", "Deportes", "Juguetes", "Libros", "Otros"
- `marca` (string, opcional)
- `stock` (number, >= 0, default: 0)

**Response (201 Created):**
```json
{
  "_id": "676d7f2e8a0c123456789xyz",
  "nombre": "iPhone 15 Pro",
  "descripcion": "Smartphone Apple con chip A17 Pro, cámara de 48MP",
  "precio": 25999,
  "precioAnterior": 29999,
  "categoria": "Electrónica",
  "marca": "Apple",
  "stock": 50,
  "activo": true,
  "valoracion": 0,
  "numReviews": 0,
  "createdAt": "2026-01-08T11:00:00.000Z"
}
```

**Errores:**
- `401`: Token no válido
- `403`: "No autorizado. Se requiere rol de administrador"
- `400`: Errores de validación

---

#### 2.6. Actualizar Producto (Admin)
**PUT** `/api/productos/:id`

**Acceso:** Privado (solo Admin)

**Headers:**
```
Authorization: Bearer <token_admin>
```

**Request Body (todos los campos opcionales):**
```json
{
  "nombre": "iPhone 15 Pro Max",
  "precio": 27999,
  "stock": 45
}
```

**Response (200 OK):**
```json
{
  "_id": "676d7f2e8a0c123456789xyz",
  "nombre": "iPhone 15 Pro Max",
  "precio": 27999,
  "stock": 45,
  "updatedAt": "2026-01-08T11:05:00.000Z"
}
```

**Errores:**
- `404`: "Producto no encontrado"
- `403`: "No autorizado. Se requiere rol de administrador"

---

#### 2.7. Eliminar Producto (Admin)
**DELETE** `/api/productos/:id`

**Acceso:** Privado (solo Admin)

**Headers:**
```
Authorization: Bearer <token_admin>
```

**Nota:** Esta es una eliminación suave (soft delete). El producto no se borra de la base de datos, solo se marca como inactivo.

**Response (200 OK):**
```json
{
  "mensaje": "Producto eliminado exitosamente"
}
```

**Errores:**
- `404`: "Producto no encontrado"
- `403`: "No autorizado. Se requiere rol de administrador"

---

### 3. Órdenes (`/api/ordenes`)

**Estado:** Rutas implementadas pero controladores pendientes de desarrollo completo.

#### 3.1. Obtener Órdenes del Usuario
**GET** `/api/ordenes`

**Acceso:** En desarrollo

---

#### 3.2. Obtener Orden por ID
**GET** `/api/ordenes/:id`

**Acceso:** En desarrollo

---

#### 3.3. Crear Nueva Orden
**POST** `/api/ordenes`

**Acceso:** En desarrollo

**Schema esperado (referencia del modelo):**
```json
{
  "items": [
    {
      "producto": "676d7f2e8a0c123456789def",
      "nombre": "Laptop HP Pavilion",
      "cantidad": 1,
      "precio": 12999,
      "imagen": "https://example.com/laptop.jpg"
    }
  ],
  "direccionEnvio": {
    "nombreCompleto": "Juan Pérez",
    "calle": "Calle Principal 123",
    "ciudad": "Ciudad de México",
    "estado": "CDMX",
    "codigoPostal": "01000",
    "pais": "México",
    "telefono": "5551234567"
  },
  "metodoPago": "tarjeta",
  "subtotal": 12999,
  "costoEnvio": 150,
  "impuestos": 2079.84,
  "total": 15228.84
}
```

**Métodos de pago disponibles:**
- `tarjeta`
- `paypal`
- `transferencia`
- `efectivo`

**Estados de orden:**
- `pendiente` (default)
- `procesando`
- `enviado`
- `entregado`
- `cancelado`

**Estados de pago:**
- `pendiente` (default)
- `pagado`
- `fallido`
- `reembolsado`

---

#### 3.4. Actualizar Estado de Orden
**PUT** `/api/ordenes/:id`

**Acceso:** En desarrollo (Admin)

---

## Códigos de Estado HTTP

| Código | Significado |
|--------|-------------|
| 200 | OK - Petición exitosa |
| 201 | Created - Recurso creado exitosamente |
| 400 | Bad Request - Error en los datos enviados |
| 401 | Unauthorized - Token inválido o no proporcionado |
| 403 | Forbidden - No tiene permisos para esta acción |
| 404 | Not Found - Recurso no encontrado |
| 500 | Internal Server Error - Error del servidor |

---

## Ejemplos de Integración

### Ejemplo con JavaScript (fetch)

#### 1. Registro de Usuario
```javascript
async function registrarUsuario(datos) {
  try {
    const response = await fetch('http://localhost:3000/api/usuarios/registro', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datos)
    });

    const resultado = await response.json();

    if (response.ok) {
      // Guardar token en localStorage
      localStorage.setItem('token', resultado.token);
      localStorage.setItem('usuario', JSON.stringify(resultado));
      return resultado;
    } else {
      throw new Error(resultado.mensaje);
    }
  } catch (error) {
    console.error('Error al registrar:', error);
    throw error;
  }
}

// Uso
registrarUsuario({
  nombre: 'Juan',
  apellido: 'Pérez',
  email: 'juan@example.com',
  password: '123456'
});
```

---

#### 2. Login de Usuario
```javascript
async function loginUsuario(email, password) {
  try {
    const response = await fetch('http://localhost:3000/api/usuarios/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const resultado = await response.json();

    if (response.ok) {
      localStorage.setItem('token', resultado.token);
      localStorage.setItem('usuario', JSON.stringify(resultado));
      return resultado;
    } else {
      throw new Error(resultado.mensaje);
    }
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    throw error;
  }
}

// Uso
loginUsuario('juan@example.com', '123456');
```

---

#### 3. Obtener Perfil (con autenticación)
```javascript
async function obtenerPerfil() {
  const token = localStorage.getItem('token');

  try {
    const response = await fetch('http://localhost:3000/api/usuarios/perfil', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      const perfil = await response.json();
      return perfil;
    } else if (response.status === 401) {
      // Token expirado o inválido
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      window.location.href = '/login';
    }
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    throw error;
  }
}
```

---

#### 4. Obtener Productos con Filtros
```javascript
async function obtenerProductos(filtros = {}) {
  const params = new URLSearchParams();

  if (filtros.page) params.append('page', filtros.page);
  if (filtros.limit) params.append('limit', filtros.limit);
  if (filtros.categoria) params.append('categoria', filtros.categoria);
  if (filtros.buscar) params.append('buscar', filtros.buscar);
  if (filtros.precioMin) params.append('precioMin', filtros.precioMin);
  if (filtros.precioMax) params.append('precioMax', filtros.precioMax);
  if (filtros.marca) params.append('marca', filtros.marca);
  if (filtros.ordenar) params.append('ordenar', filtros.ordenar);

  try {
    const response = await fetch(`http://localhost:3000/api/productos?${params}`);

    if (response.ok) {
      const datos = await response.json();
      return datos;
    }
  } catch (error) {
    console.error('Error al obtener productos:', error);
    throw error;
  }
}

// Uso
obtenerProductos({
  page: 1,
  limit: 12,
  categoria: 'Electrónica',
  ordenar: 'precio_asc'
});
```

---

#### 5. Crear Producto (Admin)
```javascript
async function crearProducto(producto) {
  const token = localStorage.getItem('token');

  try {
    const response = await fetch('http://localhost:3000/api/productos', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(producto)
    });

    if (response.ok) {
      const nuevoProducto = await response.json();
      return nuevoProducto;
    } else if (response.status === 403) {
      throw new Error('No tienes permisos de administrador');
    }
  } catch (error) {
    console.error('Error al crear producto:', error);
    throw error;
  }
}

// Uso
crearProducto({
  nombre: 'iPhone 15 Pro',
  descripcion: 'Smartphone Apple con chip A17 Pro',
  precio: 25999,
  categoria: 'Electrónica',
  marca: 'Apple',
  stock: 50
});
```

---

#### 6. Actualizar Producto (Admin)
```javascript
async function actualizarProducto(id, datos) {
  const token = localStorage.getItem('token');

  try {
    const response = await fetch(`http://localhost:3000/api/productos/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datos)
    });

    if (response.ok) {
      const productoActualizado = await response.json();
      return productoActualizado;
    }
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    throw error;
  }
}

// Uso
actualizarProducto('676d7f2e8a0c123456789def', {
  precio: 24999,
  stock: 45
});
```

---

#### 7. Eliminar Producto (Admin)
```javascript
async function eliminarProducto(id) {
  const token = localStorage.getItem('token');

  try {
    const response = await fetch(`http://localhost:3000/api/productos/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      const resultado = await response.json();
      return resultado;
    }
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    throw error;
  }
}

// Uso
eliminarProducto('676d7f2e8a0c123456789def');
```

---

### Ejemplo con Axios

```javascript
import axios from 'axios';

// Configurar instancia de axios
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para añadir token automáticamente
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores de autenticación
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Servicios
export const usuariosService = {
  registro: (datos) => api.post('/usuarios/registro', datos),
  login: (datos) => api.post('/usuarios/login', datos),
  obtenerPerfil: () => api.get('/usuarios/perfil'),
  actualizarPerfil: (datos) => api.put('/usuarios/perfil', datos)
};

export const productosService = {
  obtenerTodos: (params) => api.get('/productos', { params }),
  obtenerPorId: (id) => api.get(`/productos/${id}`),
  obtenerCategorias: () => api.get('/productos/categorias'),
  obtenerMarcas: () => api.get('/productos/marcas'),
  crear: (datos) => api.post('/productos', datos),
  actualizar: (id, datos) => api.put(`/productos/${id}`, datos),
  eliminar: (id) => api.delete(`/productos/${id}`)
};

// Uso
async function ejemploUso() {
  try {
    // Login
    const { data: usuario } = await usuariosService.login({
      email: 'juan@example.com',
      password: '123456'
    });
    localStorage.setItem('token', usuario.token);

    // Obtener productos
    const { data: productos } = await productosService.obtenerTodos({
      page: 1,
      limit: 12,
      categoria: 'Electrónica'
    });

    console.log(productos);
  } catch (error) {
    console.error('Error:', error.response?.data?.mensaje || error.message);
  }
}
```

---

## Variables de Entorno Frontend

Para configurar tu aplicación frontend, asegúrate de establecer estas variables:

```env
VITE_API_URL=http://localhost:3000/api
# o para producción
VITE_API_URL=https://tu-api.com/api
```

---

## Notas Importantes

1. **Tokens JWT:** Los tokens expiran en 30 días. Almacénalos de forma segura en `localStorage` o `sessionStorage`.

2. **CORS:** El backend está configurado para aceptar peticiones desde `http://localhost:5173` (Vite default). Si usas otro puerto, actualiza la variable `FRONTEND_URL` en el backend.

3. **Paginación:** Por defecto, la API devuelve 12 productos por página. Ajusta el parámetro `limit` según tus necesidades.

4. **Soft Delete:** Los productos eliminados no se borran físicamente, solo se marcan como inactivos y no aparecen en las consultas normales.

5. **Categorías Disponibles:**
   - Electrónica
   - Ropa
   - Hogar
   - Deportes
   - Juguetes
   - Libros
   - Otros

6. **Validaciones:** El backend realiza validaciones automáticas según los esquemas de Mongoose. Revisa los mensajes de error para más detalles.

7. **Órdenes:** El sistema de órdenes está parcialmente implementado. Los controladores completos estarán disponibles próximamente.

---

## Soporte

Para reportar problemas o sugerir mejoras, contacta al equipo de desarrollo.

**Última actualización:** 2026-01-08
