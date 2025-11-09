# 🍽️ Sistema de Punto de Venta - React Native

> **Prueba Técnica Desarrollada por Jeremy Tierra**

Aplicación móvil completa desarrollada con **React Native + Expo + TypeScript** para gestionar un sistema de punto de venta de restaurantes, incluyendo gestión de productos, inventarios, precios y movimientos.

---

## 📋 Descripción del Proyecto

Esta aplicación fue desarrollada como prueba técnica para entrevista de trabajo. Implementa un sistema completo de gestión de restaurantes con:

- 🔐 **Autenticación completa** con JWT
- 🏢 **Gestión de empresas** y usuarios
- 📦 **Punto de Venta** (categorías, proveedores, bodegas)
- 🍔 **Gestión de productos** con precios dinámicos
- 📊 **Control de inventario** con movimientos de entrada
- 🎨 **Interfaz moderna** con iconos profesionales

### 🌐 API Base
```
http://167.172.19.104:3003/api/v1
```

---

## ✨ Características Implementadas

### ✅ Flujo Principal (Requerido)
- ✅ Login de usuario con validación
- ✅ Creación de empresa (razón social, RUC, contacto, teléfono)
- ✅ Consulta y selección de roles
- ✅ Creación de usuario con validación completa
- ✅ Pantalla Home con información del usuario y empresa

### ✅ Punto de Venta - PLUS (Opcional)

#### Configuración Inicial:
- ✅ **Categorías**: Crear categorías para productos
- ✅ **Proveedores**: Registro completo con RUC, contacto, dirección
- ✅ **Bodegas**: Gestión de almacenes con locación

#### Operaciones:
- ✅ **Productos**: Creación con código, precios, impuestos (IVA/ICE), categoría y proveedor
- ✅ **Movimientos**: Registro de entradas de inventario con costo unitario
- ✅ **Precios**: Actualización de precios de productos

### 🎨 Características Adicionales
- ✅ Persistencia de sesión con AsyncStorage
- ✅ Validación en tiempo real de formularios
- ✅ Manejo de errores del API (array y string)
- ✅ Loading states en todas las operaciones
- ✅ Iconos profesionales con Ionicons
- ✅ Diseño responsive y moderno
- ✅ Navegación fluida con React Navigation

---

## 🚀 Instalación y Ejecución

### Prerrequisitos
- **Node.js** v18 o superior
- **npm** o **yarn**
- **Expo Go** app en tu dispositivo móvil

### Instalación
```bash
# Clonar el repositorio
git clone https://github.com/JeremyTierra/prueba-react-native.git
cd prueba-react-native

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
```

### Ejecutar en Dispositivo

#### Opción 1: Expo Go (Recomendado)
1. Instala **Expo Go** en tu móvil:
   - [Android - Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)
2. Escanea el **QR** que aparece en la terminal
3. La app se cargará automáticamente

#### Opción 2: Emulador
```bash
# Android
npm run android

# iOS (solo macOS)
npm run ios
```

---

## 🧪 Flujo de Prueba Completo

### 1. Login con Usuario Existente
Usa las credenciales del usuario ya registrado:
- **Email**: `luis.parrales73@gmail.com`
- **Password**: `Jocho281273*`

### 2. Configuración del Punto de Venta
```
Home → Crear Categoría → Crear Proveedor → Crear Bodega
```

### 3. Operaciones del Restaurante
```
Crear Producto → Registrar Entrada → Crear Precio
```

---

### Datos de Prueba Sugeridos (Para crear nuevas entidades)

#### Usuario Existente (Para Login):
- **Email**: `luis.parrales73@gmail.com`
- **Password**: `Jocho281273*`

#### Empresa (Si deseas crear una nueva):
- **Razón Social**: Restaurant Demo S.A.
- **RUC**: 0993350508001
- **Contacto**: Juan Pérez
- **Teléfono**: 0987654321

#### Usuario Nuevo (Si deseas crear otro):
- **Nombres**: Jeremy
- **Apellidos**: Tierra
- **Email**: jeremy@restaurant.com
- **Password**: Test123456
- **Teléfono**: 0987654321

> **Nota**: El sistema ya tiene un usuario registrado. Puedes usar `luis.parrales73@gmail.com` / `Jocho281273*` para login directo.

## 🏗️ Arquitectura del Proyecto

### Estructura de Carpetas
```
src/
├── api/                  # Servicios de API
│   ├── auth.ts          # Login
│   ├── empresa.ts       # Gestión de empresas
│   ├── roles.ts         # Consulta de roles
│   ├── usuario.ts       # Gestión de usuarios
│   ├── categoria.ts     # CRUD categorías
│   ├── proveedor.ts     # CRUD proveedores
│   ├── bodega.ts        # CRUD bodegas
│   ├── producto.ts      # CRUD productos
│   ├── movimiento.ts    # Registro de movimientos
│   ├── precio.ts        # Actualización de precios
│   └── client.ts        # Axios con interceptores
├── components/          # Componentes reutilizables
│   ├── FormInput.tsx    # Input con validación
│   └── PrimaryButton.tsx # Botón con estados
├── config/              # Configuración global
│   └── constants.ts     # Colores, tamaños, espaciado
├── context/             # Context API
│   └── AuthContext.tsx  # Estado global de autenticación
├── navigation/          # Navegación
│   └── AppNavigator.tsx # Stack Navigator (11 pantallas)
├── screens/             # Pantallas de la app
│   ├── LoginScreen.tsx
│   ├── CompanyCreateScreen.tsx
│   ├── RolesScreen.tsx
│   ├── UserCreateScreen.tsx
│   ├── HomeScreen.tsx
│   ├── CategoryCreateScreen.tsx
│   ├── ProviderCreateScreen.tsx
│   ├── WarehouseCreateScreen.tsx
│   ├── ProductCreateScreen.tsx
│   ├── MovementCreateScreen.tsx
│   └── PriceCreateScreen.tsx
└── types/               # TypeScript types
    └── index.ts         # Interfaces y tipos
```

### Tecnologías Utilizadas

#### Core
- **React Native** 0.81.5
- **Expo** ~54.0.23
- **TypeScript** 5.3.3

#### Navegación
- **@react-navigation/native** 7.0.15
- **@react-navigation/native-stack** 7.1.13

#### UI/UX
- **@expo/vector-icons** (Ionicons)
- **@react-native-picker/picker** 2.10.0

#### Estado y Datos
- **Axios** 1.7.9 (HTTP client)
- **@react-native-async-storage/async-storage** 2.1.0

#### Desarrollo
- **babel-preset-expo** ~12.0.5
- **@types/react** 19.1.10

---

## 🎨 Patrones y Buenas Prácticas

### Arquitectura
- ✅ **Separación de responsabilidades**: API, Components, Screens
- ✅ **TypeScript estricto**: Interfaces completas para todo
- ✅ **Componentes reutilizables**: FormInput, PrimaryButton
- ✅ **Context API**: Estado global de autenticación
- ✅ **Centralización**: Exports consolidados en index.ts

### Validación y UX
- ✅ **Validación en tiempo real**: Feedback inmediato
- ✅ **Estados de carga**: Loading indicators
- ✅ **Manejo de errores**: Try-catch con mensajes descriptivos
- ✅ **Persistencia de sesión**: JWT en AsyncStorage
- ✅ **Navegación fluida**: Reset de stack en puntos clave

### Seguridad
- ✅ **JWT persistente**: Token en AsyncStorage
- ✅ **Auto-inyección**: Interceptor Axios con Bearer token
- ✅ **Validación de email**: Regex correcto
- ✅ **Logout completo**: Limpia token + reset navegación

---

## 📱 Pantallas de la Aplicación

### Flujo Principal
1. **Login** - Autenticación con email/password
2. **Crear Empresa** - Registro de empresa con datos completos
3. **Seleccionar Rol** - Lista de roles disponibles
4. **Crear Usuario** - Registro con validación completa
5. **Home** - Dashboard con información y menú

### Punto de Venta
6. **Crear Categoría** - Organización de productos
7. **Crear Proveedor** - Registro de proveedores
8. **Crear Bodega** - Gestión de almacenes
9. **Crear Producto** - Productos con precios e impuestos
10. **Registrar Entrada** - Movimientos de inventario
11. **Crear Precio** - Actualización de precios

---

## 🔌 API Endpoints Utilizados

### Autenticación
- `POST /auth/login` - Login de usuario

### Empresas
- `POST /empresas` - Crear empresa
- `GET /empresas/:id` - Obtener empresa

### Roles
- `GET /roles` - Listar roles

### Usuarios
- `POST /usuarios` - Crear usuario

### Punto de Venta
- `POST /categorias` - Crear categoría
- `GET /categorias/buscatodos/:empresaId` - Listar categorías
- `POST /proveedores` - Crear proveedor
- `GET /proveedores/buscatodos/:empresaId` - Listar proveedores
- `POST /bodegas` - Crear bodega
- `GET /bodegas/buscatodos/:empresaId` - Listar bodegas
- `POST /productos` - Crear producto
- `GET /productos/buscatodos/:empresaId` - Listar productos
- `POST /movimientos` - Registrar movimiento
- `POST /precios` - Crear precio

---

## 🐛 Debugging y Solución de Problemas

### Error: "Boolean casting" en Android
**Solución**: Downgrade de `react-native-screens@4.16.0`
```bash
npm install react-native-screens@4.16.0
```

### Error: "Alert.alert array buttons crash"
**Solución**: Usar navegación directa en lugar de Alert con arrays

### Error: "Unable to resolve module @expo/vector-icons"
**Solución**: 
```bash
npm install @expo/vector-icons
npx expo start -c
```

---

## 📊 Métricas del Proyecto

- **Pantallas**: 11 pantallas completas
- **Componentes**: 2 componentes reutilizables
- **Servicios API**: 11 archivos de servicios
- **Interfaces TypeScript**: 30+ interfaces
- **Líneas de código**: ~3,000 líneas
- **Tiempo de desarrollo**: Prueba técnica completa

---

## 👨‍💻 Autor

**Jeremy Tierra**
- Desarrollador Full Stack
- Especializado en React Native + TypeScript
- Email: [tu-email@ejemplo.com]

---

## 📄 Licencia

Este proyecto fue desarrollado como prueba técnica para entrevista de trabajo.

---

## 🙏 Agradecimientos

- **Expo Team** por la excelente plataforma de desarrollo
- **React Navigation** por la solución de navegación
- **API Provider** por el backend de pruebas

---

## 📝 Notas Adicionales

### Próximas Mejoras Sugeridas
- [ ] Implementar búsqueda y filtros en listas
- [ ] Agregar pantallas de visualización (lista de productos, etc.)
- [ ] Implementar edición y eliminación de registros
- [ ] Agregar gráficos de estadísticas
- [ ] Implementar modo offline
- [ ] Agregar tests unitarios y E2E
- [ ] Implementar notificaciones push
- [ ] Agregar modo oscuro

### Características Técnicas Destacadas
- ✅ Arquitectura escalable y mantenible
- ✅ TypeScript estricto en todo el proyecto
- ✅ Validación completa de formularios
- ✅ Manejo robusto de errores
- ✅ Persistencia de sesión
- ✅ Diseño moderno y profesional
- ✅ Código limpio y documentado

---

**¡Gracias por revisar este proyecto!** 🚀
├── api/              # Servicios de comunicación con el backend
│   ├── client.ts     # Cliente axios con interceptores
│   ├── auth.ts       # Servicio de autenticación
│   ├── empresa.ts    # Servicio de empresas
│   ├── roles.ts      # Servicio de roles
│   ├── usuario.ts    # Servicio de usuarios
│   └── index.ts      # Exportación centralizada
├── screens/          # Pantallas de la aplicación
│   ├── CompanyCreateScreen.tsx
│   ├── RolesScreen.tsx
│   ├── UserCreateScreen.tsx
│   ├── LoginScreen.tsx
│   ├── HomeScreen.tsx
│   └── index.ts
├── components/       # Componentes reutilizables
│   ├── FormInput.tsx
│   ├── PrimaryButton.tsx
│   └── index.ts
├── navigation/       # Configuración de navegación
│   ├── AppNavigator.tsx
│   └── index.ts
├── context/          # Estado global con Context API
│   ├── AuthContext.tsx
│   └── index.ts
├── types/            # Definiciones de TypeScript
│   └── index.ts
└── config.ts         # Configuración y constantes
```

### 🎯 Buenas Prácticas Implementadas

1. **✅ TypeScript Estricto**: Interfaces bien definidas, type safety completo
2. **✅ Arquitectura Modular**: Separación clara de responsabilidades
3. **✅ Componentes Reutilizables**: DRY principle aplicado
4. **✅ Clean Code**: Nombres descriptivos, funciones pequeñas y enfocadas
5. **✅ Manejo de Estado**: Context API para autenticación, AsyncStorage para persistencia
6. **✅ Validaciones Robustas**: Validación en tiempo real con feedback visual
7. **✅ UX Profesional**: Estados de carga, manejo de errores, KeyboardAvoidingView
8. **✅ Seguridad**: JWT tokens, interceptores HTTP, manejo de sesiones

---

## 🛠️ Tecnologías y Dependencias


### Core
- **React Native** 0.81.5
- **Expo** ~54.0.23
- **TypeScript** (strict mode)
- **React** 19.1.0

### Navegación & UI
- **React Navigation** (native + native-stack)
- **React Native Paper** (componentes UI)

### HTTP & Storage
- **Axios** (cliente HTTP con interceptores)
- **AsyncStorage** (persistencia local)

### Formularios
- **React Hook Form** + **Zod** (validaciones)

---

## � Endpoints del API

### 1. Crear Empresa
```http
POST /api/v1/empresa
Body: { nombre, ruc, direccion }
```

### 2. Obtener Roles
```http
GET /api/v1/roles
```

### 3. Crear Usuario
```http
POST /api/v1/usuarios
Body: { nombre, apellido, telefono, correo, password, empresaId, rolId }
```

### 4. Login
```http
POST /api/v1/auth
Body: { correo, password }
Response: { access_token, data }
```

---

## 🔧 Configuración

### Cambiar URL del API
Edita `src/config.ts`:
```typescript
export const API_CONFIG = {
  BASE_URL: 'http://167.172.19.104:3003/api/v1',
  TIMEOUT: 10000,
};
```

## 🎨 Características Destacadas

### 🔒 Autenticación con JWT
- Token almacenado en AsyncStorage
- Interceptores automáticos en Axios
- Manejo de sesión expirada (401)

### ✅ Validaciones Completas
- RUC: 11 dígitos exactos
- Email: Formato válido
- Teléfono: 9-15 dígitos
- Contraseñas: Mínimo 6 caracteres + confirmación
- Validación en tiempo real

### 🎯 Componentes Reutilizables
```typescript
<FormInput
  label="Email"
  value={email}
  error={errors.email}
  touched={touched.email}
  keyboardType="email-address"
/>

<PrimaryButton
  title="Iniciar Sesión"
  onPress={handleLogin}
  loading={loading}
/>
```

### 📱 Navegación Tipada
```typescript
type RootStackParamList = {
  Roles: { empresaId: number };
  UserCreate: { empresaId: number; rolId: number };
};
```

---

## 🧪 Testing Manual

### Crear datos de prueba:
```javascript
Empresa:
  - Nombre: "Restaurant Demo"
  - RUC: "12345678901"
  - Dirección: "Av. Principal 123, Lima"

Usuario:
  - Nombre: "Test"
  - Apellido: "User"
  - Email: "test@example.com"
  - Password: "test123"
  - Teléfono: "987654321"
```

---

## 🐛 Troubleshooting

### Metro Bundler no inicia
```bash
npm start -- --clear
```

### Dependencias incompatibles
```bash
npx expo install --fix
```

### Error de conexión al API
- Verificar que el API esté disponible
- Comprobar conexión a internet
- Probar la URL en navegador primero

---

## 📈 Posibles Mejoras Futuras

### Plus Opcionales (según requisitos)
- [ ] Creación de productos
- [ ] Creación de movimientos (ENTRADA)
- [ ] Creación de precios

### Mejoras Adicionales
- [ ] Tests unitarios (Jest + Testing Library)
- [ ] Refresh token
- [ ] Modo offline
- [ ] Dark mode
- [ ] Internacionalización (i18n)

---

## � Notas del Desarrollador

### Decisiones de Diseño

**¿Por qué TypeScript?**
- Mayor seguridad en el código
- Detección temprana de errores
- Mejor experiencia de desarrollo

**¿Por qué Context API en lugar de Redux?**
- Suficiente para el scope del proyecto
- Más ligero y simple
- No sobre-ingeniería

**¿Por qué Axios en lugar de Fetch?**
- Interceptores para tokens
- Manejo de errores centralizado
- Sintaxis más limpia

---

## 👨‍💻 Autor

Desarrollado como prueba técnica para entrevista de trabajo, demostrando:

✅ React Native & Expo  
✅ TypeScript avanzado  
✅ Arquitectura de software  
✅ Clean Code  
✅ Integración con APIs REST  
✅ Manejo de estado  
✅ UI/UX moderno  
✅ Buenas prácticas de desarrollo  

---

## 📄 Licencia

Proyecto privado creado con fines de evaluación técnica.

---
