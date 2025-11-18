// Tipos TypeScript para el sistema de gestión

export interface Proveedor {
  id: number
  nombre: string
  contacto: string | null
  telefono: string | null
  email: string | null
  notas: string | null
  created_at: Date
  updated_at: Date
}

export interface Producto {
  id: number
  nombre: string
  categoria: string | null
  descripcion: string | null
  estado: 'activo' | 'inactivo'
  costo_base?: number | null
  precio_venta?: number | null
  stock_actual: number
  stock_minimo: number
  created_at: Date
  updated_at: Date
}

export interface ProveedorProducto {
  id: number
  proveedor_id: number
  producto_id: number
  costo: number
  ultima_compra: Date | null
  es_proveedor_preferido: boolean
  created_at: Date
  updated_at: Date
}

export interface Cliente {
  id: number
  nombre: string
  telefono: string | null
  email: string | null
  direccion: string | null
  notas: string | null
  created_at: Date
  updated_at: Date
}

export type CanalVenta = 'local' | 'mercado_libre'
export type MedioPago = 'efectivo' | 'mercado_pago' | 'transferencia' | 'otro'

export interface Venta {
  id: number
  fecha: Date
  cliente_id: number | null
  canal: CanalVenta
  medio_pago: MedioPago
  total_costo: number
  total_venta: number
  ganancia: number
  es_en_cuotas: boolean
  fecha_liquidacion: Date | null
  notas: string | null
  created_at: Date
  updated_at: Date
}

export interface VentaDetalle {
  id: number
  venta_id: number
  producto_id: number
  proveedor_id: number | null
  cantidad: number
  costo_unitario: number
  precio_unitario: number
  subtotal_costo: number
  subtotal_venta: number
  created_at: Date
}

export interface CuotaCliente {
  id: number
  venta_id: number
  cliente_id: number
  cantidad_cuotas: number
  frecuencia: 'semanal' | 'mensual'
  monto_cuota: number
  fecha_primera_cuota: Date
  cuotas_pagadas: number
  cuotas_pendientes: number
  saldo_total: number
  estado: 'activo' | 'completado' | 'vencido'
  created_at: Date
  updated_at: Date
}

export interface CuotaPago {
  id: number
  cuota_cliente_id: number
  numero_cuota: number
  fecha_pago: Date
  monto_pagado: number
  medio_pago: MedioPago
  notas: string | null
  created_at: Date
}

export type TipoMovimiento = 'compra' | 'pago' | 'ajuste'

export interface MovimientoProveedor {
  id: number
  proveedor_id: number
  tipo: TipoMovimiento
  monto: number
  fecha: Date
  descripcion: string | null
  venta_detalle_id: number | null
  created_at: Date
}

export interface Notificacion {
  id: number
  tipo: 'cuota_vencida' | 'stock_bajo' | 'liquidacion_pendiente' | 'general'
  titulo: string
  mensaje: string
  entidad_tipo: string | null
  entidad_id: number | null
  leida: boolean
  fecha: Date
  created_at: Date
}

// DTOs para crear entidades
export interface CreateVentaDTO {
  fecha: Date
  cliente_id?: number
  canal: CanalVenta
  medio_pago: MedioPago
  fecha_liquidacion?: Date
  es_en_cuotas: boolean
  notas?: string
  productos: {
    producto_id: number
    proveedor_id?: number
    cantidad: number
    costo_unitario: number
    precio_unitario: number
  }[]
  cuotas?: {
    cantidad_cuotas: number
    frecuencia: 'semanal' | 'mensual'
    monto_cuota: number
    fecha_primera_cuota: Date
  }
}

// Interfaces para reportes
export interface ProductoMasVendido {
  producto_id: number
  nombre: string
  categoria: string | null
  total_vendido: number
  cantidad_total: number
  ganancia_total: number
}

export interface ResumenPorMedioPago {
  medio_pago: MedioPago
  cantidad_ventas: number
  total_ventas: number
  ganancia_total: number
}

export interface ResumenPorCanal {
  canal: CanalVenta
  cantidad_ventas: number
  total_ventas: number
  ganancia_total: number
}

export interface ComparacionPrecios {
  producto_id: number
  producto_nombre: string
  proveedores: {
    proveedor_id: number
    proveedor_nombre: string
    costo: number
    ultima_compra: Date | null
    es_mas_barato: boolean
  }[]
}
