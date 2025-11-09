/**
 * Tipos y interfaces para la aplicación
 * Define la estructura de datos utilizada en toda la app
 */

// ============ EMPRESA ============
export interface Empresa {
  idempresa: string;
  razonsocial: string;
  ruc: number | string;
  contacto: string;
  telefono: string;
}

export interface CreateEmpresaData {
  razonsocial: string;
  ruc: string;
  contacto: string;
  telefono: string;
}

export interface EmpresaResponse {
  success: boolean;
  message: string;
  data: Empresa;
}

// ============ ROL ============
export interface Rol {
  idroles: string;
  nombre: string;
  fechacreacion?: string;
}

export interface RolesResponse {
  success: boolean;
  message: string;
  data: Rol[];
}

// ============ USUARIO ============
export interface Usuario {
  iduser: string;
  identificacion?: string;
  nombres: string;
  apellidos: string;
  email: string;
  telefono: string;
  direccion?: string;
  fechacreacion?: string;
  fechaactualizacion?: string;
  empresa?: {
    idempresa: string;
    razonsocial: string;
    ruc: string;
    contacto: string;
    telefono: string;
  };
  role?: {
    idroles: string;
    nombre: string;
    fechacreacion?: string;
  };
}

export interface CreateUsuarioData {
  identificacion: string;
  nombres: string;
  apellidos: string;
  email: string;
  password: string;
  telefono: string;
  direccion: string;
  role: string;
  empresa: string;
}

export interface UsuarioResponse {
  message: string;
  data: Usuario;
}

// ============ AUTENTICACIÓN ============
export interface LoginData {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  data: {
    user: Usuario;
    token: string;
  };
}

// ============ API RESPONSE GENÉRICA ============
export interface ApiError {
  message: string;
  error?: string;
  statusCode?: number;
}

// ============ PUNTO DE VENTA ============

// Categoría
export interface Categoria {
  idcategoria: string;
  nombre: string;
  descripcion?: string;
  empresa: string;
  usuario: string;
  fechacreacion?: string;
  fechaactualizacion?: string;
}

export interface CreateCategoriaData {
  nombre: string;
  empresa: string;
  usuario: string;
}

export interface CategoriasResponse {
  success: boolean;
  message: string;
  data: Categoria[];
}

// Proveedor
export interface Proveedor {
  idproveedor: string;
  razonsocial: string;
  identification: string;
  direccion: string;
  email: string;
  telefono: string;
  contacto: string;
  empresa: string;
  usuario: string;
  fechacreacion: string;
  fechaactualizacion: string;
}

export interface CreateProveedorData {
  razonsocial: string;
  identification: string;
  direccion: string;
  email: string;
  telefono: string;
  contacto: string;
  empresa: string;
  usuario: string;
  productos: string[];
}

export interface ProveedoresResponse {
  success: boolean;
  message: string;
  data: Proveedor[];
}

// Bodega
export interface Bodega {
  idbodega: string;
  nombre: string;
  locacion?: string;
  empresa: string;
  usuario: string;
  fechacreacion?: string;
  fechaactualizacion?: string;
}

export interface CreateBodegaData {
  nombre: string;
  locacion: string;
  empresa: string;
  usuario: string;
}

export interface BodegasResponse {
  success: boolean;
  message: string;
  data: Bodega[];
}

// Producto
export interface Producto {
  idproducto: string;
  nombre: string;
  codigoprincipal: string;
  codigoauxiliar: string;
  categoria: string;
  empresa: string;
  usuario: string;
  gravaiva: boolean;
  gravaice: boolean;
  imagen?: string;
  margen: number;
  fechacreacion?: string;
  fechaactualizacion?: string;
}

export interface CreateProductoData {
  codigoprincipal: string;
  codigoauxiliar: string;
  nombre: string;
  gravaiva: boolean;
  gravaice: boolean;
  categoria: string;
  usuario: string;
  imagen: string;
  margen: number;
  bodega: string[];
  proveedor: string[];
}

export interface ProductoResponse {
  success: boolean;
  message?: string;
  data?: Producto;
  _id?: string;
  nombre?: string;
  categoria?: string;
  empresa?: string;
  precio?: number;
  proveedor?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductosResponse {
  success: boolean;
  message: string;
  data: Producto[];
}

// Movimiento
export interface Movimiento {
  _id: string;
  type: string;
  quantity: number;
  unitCost: number;
  product: string;
  warehouse: string;
  empresa: string;
  usuario: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateMovimientoData {
  type: string;
  quantity: number;
  unitCost: number;
  product: string;
  warehouse: string;
  empresa: string;
  usuario: string;
}

export interface MovimientoResponse {
  success: boolean;
  message?: string;
  data?: Movimiento;
  _id?: string;
  producto?: string;
  cantidad?: number;
  empresa?: string;
  bodega_desde?: string;
  bodega_hasta?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Precio
export interface Precio {
  _id: string;
  producto: string;
  empresa: string;
  valor: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreatePrecioData {
  valor: number;
  enuso: boolean;
  usuario: string;
  empresa: string;
}

export interface PrecioResponse {
  success: boolean;
  message?: string;
  data?: Precio;
  _id?: string;
  producto?: string;
  empresa?: string;
  valor?: number;
  createdAt?: string;
  updatedAt?: string;
}

// ============ NAVEGACIÓN ============
export type RootStackParamList = {
  CompanyCreate: undefined;
  Roles: { empresaId: string };
  UserCreate: { empresaId: string; rolId: string };
  Login: undefined;
  Home: undefined;
  // Punto de Venta
  CategoryCreate: undefined;
  ProviderCreate: undefined;
  WarehouseCreate: undefined;
  ProductCreate: undefined;
  MovementCreate: undefined;
  PriceCreate: undefined;
};

// ============ CONTEXT ============
export interface AuthContextType {
  token: string | null;
  usuario: Usuario | null;
  login: (token: string, usuario: Usuario) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
}
