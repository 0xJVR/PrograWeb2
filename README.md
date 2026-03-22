# Frontend Svelte 5 — Portal Productos

## Descripción
Frontend SPA construido con Svelte 5 y Vite para el portal de productos e-commerce. Consume la API REST del backend Express/MongoDB existente. Implementa autenticación JWT, CRUD completo de productos, gestión de usuarios (admin) y sistema de notificaciones.

## Requisitos previos
- Node.js >= 18
- Backend corriendo en el puerto 3000
- MongoDB con datos de seed cargados

## Instalación y ejecución

### 1. Instalar dependencias del backend
```bash
cd <raíz-del-repositorio>
npm install
```

### 2. Configurar variables de entorno del backend
```bash
cp .env.example .env
# Editar .env si es necesario:
# PORT=3000
# MONGODB_URI=mongodb://localhost:27017/portal-productos
# JWT_SECRET=tu_clave_secreta_super_segura_cambiala
```

### 3. Cargar datos de prueba (seed)
```bash
node src/scripts/seedDatabase.js
```

### 4. Arrancar el backend
```bash
npm start
```

### 5. Instalar dependencias del frontend
```bash
cd frontend
npm install
```

### 6. Arrancar el frontend en modo desarrollo
```bash
npm run dev
```
El frontend estará disponible en `http://localhost:5173`

### 7. Credenciales de prueba
| Rol | Email | Contraseña |
|-----|-------|-----------|
| Admin | admin@test.com | admin123 |
| Usuario | user@test.com | user123 |

## Estructura del proyecto
```
src/
├── app.css                        # Estilos globales, variables CSS, reset
├── App.svelte                     # Componente raíz con Router
├── main.js                        # Entry point
├── routes.js                      # Definición de rutas del SPA
├── lib/
│   ├── stores/
│   │   ├── auth.svelte.js         # Estado global de autenticación
│   │   ├── products.svelte.js     # Estado global de productos
│   │   ├── users.svelte.js        # Estado global de usuarios (admin)
│   │   └── toast.svelte.js        # Estado global de notificaciones
│   ├── services/
│   │   ├── api.js                 # Cliente HTTP base (fetch wrapper con token)
│   │   ├── authService.js         # Llamadas a endpoints de auth/perfil
│   │   ├── productService.js      # Llamadas a endpoints de productos
│   │   └── userService.js         # Llamadas a endpoints de admin/usuarios
│   └── utils/
│       ├── validators.js          # Validaciones de formularios
│       └── constants.js           # Roles y rutas
├── components/
│   ├── layout/
│   │   ├── Navbar.svelte          # Barra de navegación responsive
│   │   ├── Footer.svelte          # Footer
│   │   └── Toast.svelte           # Sistema de notificaciones toast
│   ├── auth/
│   │   └── ProtectedRoute.svelte  # Wrapper de protección de rutas
│   ├── products/
│   │   ├── ProductCard.svelte     # Tarjeta de producto
│   │   ├── ProductList.svelte     # Grid de productos
│   │   ├── ProductForm.svelte     # Formulario crear/editar producto
│   │   ├── ProductDetail.svelte   # Vista detalle de producto
│   │   ├── ProductFilters.svelte  # Filtros de búsqueda
│   │   └── ProductSkeleton.svelte # Skeleton loader
│   ├── users/
│   │   ├── UserRow.svelte         # Fila de usuario en tabla
│   │   ├── UserList.svelte        # Tabla de usuarios
│   │   └── UserForm.svelte        # Formulario editar usuario
│   └── ui/
│       ├── Button.svelte          # Botón reutilizable
│       ├── Modal.svelte           # Modal de confirmación
│       ├── Spinner.svelte         # Indicador de carga
│       └── Input.svelte           # Input con validación
└── pages/
    ├── Login.svelte               # Página de inicio de sesión
    ├── Register.svelte            # Página de registro
    ├── Products.svelte            # Listado de productos
    ├── ProductDetailPage.svelte   # Detalle de producto
    ├── ProductCreate.svelte       # Crear producto (admin)
    ├── ProductEdit.svelte         # Editar producto (admin)
    ├── Profile.svelte             # Perfil del usuario
    ├── AdminUsers.svelte          # Gestión de usuarios (admin)
    └── NotFound.svelte            # Página 404
```

## Uso de Runes de Svelte 5

### $state()
| Archivo | Variable | Descripción |
|---------|----------|-------------|
| auth.svelte.js | token, user, loading, error | Estado de autenticación |
| products.svelte.js | products, selectedProduct, loading, error, filters, currentPage | Estado de productos |
| users.svelte.js | users, loading, error | Estado de usuarios (admin) |
| toast.svelte.js | toasts | Notificaciones activas |

### $derived()
| Archivo | Variable | Derivado de | Descripción |
|---------|----------|-------------|-------------|
| auth.svelte.js | isAuthenticated | token, user | Si hay sesión activa |
| auth.svelte.js | isAdmin | user.role | Si es administrador |
| auth.svelte.js | displayName | user.name | Nombre para mostrar |
| products.svelte.js | filteredProducts | products + filters | Productos filtrados |
| products.svelte.js | categories | products | Categorías únicas |
| products.svelte.js | productCount | products | Total de productos |
| products.svelte.js | totalPages | filteredProducts, pageSize | Páginas totales de paginación |
| products.svelte.js | paginatedProducts | filteredProducts, currentPage | Productos de la página actual |
| users.svelte.js | userCount, adminCount, regularUserCount | users | Contadores por rol |
| Navbar.svelte | currentPath | router.location | Resaltado de nav activo |

### $effect()
| Archivo | Efecto | Descripción |
|---------|--------|-------------|
| auth.svelte.js | Persistencia localStorage | Sincroniza token con localStorage |
| Products.svelte | Carga inicial | Carga productos al montar (protegido contra duplicación) |
| AdminUsers.svelte | Carga usuarios | Carga usuarios al montar (protegido contra duplicación) |
| ProtectedRoute.svelte | Redirección | Redirige si no autenticado/autorizado |
| ProductDetailPage.svelte | Carga detalle | Carga producto por ID (protegido contra duplicación) |
| ProductEdit.svelte | Carga producto | Carga producto para edición (protegido contra duplicación) |

### $props() y callbacks
| Componente | Props | Callbacks | Descripción |
|------------|-------|-----------|-------------|
| ProductCard | product | onEdit, onDelete | Tarjeta de producto |
| ProductForm | initialData, loading | onSave, onCancel | Formulario producto |
| ProductList | products | onEdit, onDelete | Grid de productos |
| ProductFilters | filters, categories | onFilterChange | Filtros de búsqueda |
| ProductDetail | product, isAdmin | onEdit, onDelete | Detalle de producto |
| UserRow | user, currentUserId | onRoleChange, onDelete | Fila de usuario |
| UserList | users, currentUserId | onRoleChange, onDelete | Tabla de usuarios |
| Modal | open, title, variant | onconfirm, oncancel | Modal confirmación |
| Button | variant, disabled, loading, type | onclick | Botón reutilizable |
| Input | label, type, value, error, required | oninput | Input con validación |
| ProtectedRoute | requiredRole | - | Protección de rutas |
| Spinner | size | - | Indicador de carga |

## Endpoints del backend utilizados

### Autenticación
| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/login | Iniciar sesión | No |
| POST | /api/auth/register | Registrar usuario | No |
| GET | /api/auth/verify | Verificar token / restaurar sesión | Sí |

### Productos
| Método | Endpoint | Descripción | Auth | Rol |
|--------|----------|-------------|------|-----|
| GET | /api/products | Listar productos | No | - |
| GET | /api/products/:id | Detalle producto | No | - |
| POST | /api/products | Crear producto | Sí | admin |
| PUT | /api/products/:id | Editar producto | Sí | admin |
| DELETE | /api/products/:id | Eliminar producto | Sí | admin |

### Usuarios / Perfil
| Método | Endpoint | Descripción | Auth | Rol |
|--------|----------|-------------|------|-----|
| GET | /api/users/profile | Obtener perfil | Sí | any |
| PUT | /api/users/profile | Actualizar nombre | Sí | any |
| POST | /api/users/change-password | Cambiar contraseña | Sí | any |

### Admin
| Método | Endpoint | Descripción | Auth | Rol |
|--------|----------|-------------|------|-----|
| GET | /api/admin/users | Listar usuarios | Sí | admin |
| POST | /api/admin/users | Crear usuario | Sí | admin |
| PUT | /api/admin/users/:id | Editar usuario/rol | Sí | admin |
| DELETE | /api/admin/users/:id | Eliminar usuario | Sí | admin |

## Funcionalidades implementadas
- [x] Login con validación y manejo de errores
- [x] Registro de nuevos usuarios
- [x] Persistencia de sesión con localStorage
- [x] Restauración automática de sesión al recargar
- [x] Protección de rutas por autenticación y rol
- [x] Listado de productos con grid responsive
- [x] Filtros de productos: búsqueda por nombre, categoría, rango de precio
- [x] Detalle de producto con imagen
- [x] Crear producto (admin) con upload de imagen
- [x] Editar producto (admin) con precarga de datos
- [x] Eliminar producto (admin) con confirmación modal
- [x] Gestión de usuarios (admin): listar, crear, cambiar rol, eliminar
- [x] Perfil de usuario: editar nombre, cambiar contraseña
- [x] Sistema de notificaciones toast (success, error, warning)
- [x] Navbar responsive con menú hamburguesa
- [x] Skeleton loaders durante carga
- [x] Spinners en botones durante envío
- [x] Validación de formularios con mensajes inline
- [x] Manejo de errores 401 (logout automático) y 403
- [x] Página 404
- [x] Estado activo/inactivo en productos (badge en listado y detalle, toggle en formulario)
- [x] Paginación en listado de productos con $derived()

## Decisiones técnicas
- **svelte-spa-router**: Router ligero y maduro para SPAs Svelte 5 sin SvelteKit. Soporta hash-based routing, parámetros de ruta y navegación programática.
- **CSS puro con variables**: Sin dependencias de UI framework. Variables CSS centralizadas para consistencia. Scoped styles en cada componente.
- **Stores como .svelte.js**: Aprovecha las runes de Svelte 5 ($state, $derived, $effect) fuera de componentes para estado global reactivo.
- **Fetch wrapper centralizado**: Un solo punto para manejo de tokens, errores HTTP y parsing JSON, evitando duplicación en cada componente.
- **Callbacks en lugar de eventos**: Comunicación hijo-padre mediante funciones pasadas como props, siguiendo el patrón de Svelte 5 sin createEventDispatcher.
