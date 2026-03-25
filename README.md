# Frontend Svelte 5 para Portal Productos

## Descripción
SPA construida con Svelte 5 y Vite. Consume la API REST del backend Express/MongoDB del proyecto ([PrograWeb1](https://github.com/0xJVR/PrograWeb1)).

## Instalación y ejecución

### 1. Clonar el repositorio principal con el submódulo de frontend
```bash
git clone --recurse-submodules https://github.com/0xJVR/PrograWeb1
cd PrograWeb1
```

### 2. Configurar el backend
```bash
cp .env.example .env
# Ajusta el puerto, URI de Mongo o JWT secret
```

### 3. Instalar dependencias e iniciar el backend
```bash
npm install
node src/scripts/seedDatabase.js   # carga datos de prueba
npm start                          # escucha en http://localhost:3000
```

### 4. Instalar dependencias e iniciar el frontend
En otra terminal, desde la raíz del proyecto:
```bash
cd frontend
npm install
npm run dev   # disponible en http://localhost:5173
```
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

## Funcionalidades

- Login, registro y persistencia de sesión con localStorage
- Restauración automática de sesión al recargar
- Protección de rutas por autenticación y rol
- Listado de productos con grid responsive y paginación
- Filtros por nombre, categoría y rango de precio
- CRUD completo de productos (admin), con upload de imagen
- Gestión de usuarios (admin): listar, crear, cambiar rol, eliminar
- Perfil: editar nombre y cambiar contraseña
- Notificaciones toast (success, error, warning)
- Navbar responsive con menú hamburguesa
- Skeleton loaders y spinners durante carga
- Validación de formularios con mensajes inline
- Logout automático en errores 401


## Decisiones técnicas
- **svelte-spa-router**: Router ligero para SPAs Svelte 5 sin SvelteKit. Soporta hash-based routing, parámetros de ruta y navegación programática.
- **CSS puro con variables**: Sin dependencias de UI framework. Variables CSS centralizadas para consistencia. Scoped styles en cada componente.
- **Stores como .svelte.js**: Aprovecha las runes de Svelte 5 ($state, $derived, $effect) fuera de componentes para estado global reactivo.
- **Fetch wrapper centralizado**: Un solo punto para manejo de tokens, errores HTTP y parsing JSON, evitando duplicación en cada componente.
- **Callbacks en lugar de eventos**: Comunicación hijo-padre mediante funciones pasadas como props, siguiendo el patrón de Svelte 5 sin createEventDispatcher.
