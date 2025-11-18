import { NextResponse } from 'next/server'
import { query, queryOne } from '@/lib/db'

// GET - Dashboard principal con métricas clave
export async function GET() {
  try {
    // Ventas del día
    const ventasHoy = await queryOne<{ total: number; ganancia: number; cantidad: number }>(`
      SELECT 
        COALESCE(SUM(total_venta), 0) as total,
        COALESCE(SUM(ganancia), 0) as ganancia,
        COUNT(*) as cantidad
      FROM ventas
      WHERE DATE(fecha) = CURRENT_DATE
    `)
    
    // Ventas del mes
    const ventasMes = await queryOne<{ total: number; ganancia: number; cantidad: number }>(`
      SELECT 
        COALESCE(SUM(total_venta), 0) as total,
        COALESCE(SUM(ganancia), 0) as ganancia,
        COUNT(*) as cantidad
      FROM ventas
      WHERE EXTRACT(MONTH FROM fecha) = EXTRACT(MONTH FROM CURRENT_DATE)
        AND EXTRACT(YEAR FROM fecha) = EXTRACT(YEAR FROM CURRENT_DATE)
    `)
    
    // Deuda total de clientes
    const deudaClientes = await queryOne<{ total: number; cantidad: number }>(`
      SELECT 
        COALESCE(SUM(saldo_total), 0) as total,
        COUNT(*) as cantidad
      FROM cuotas_clientes
      WHERE estado = 'activo'
    `)
    
    // Deuda total con proveedores
    const deudaProveedores = await queryOne<{ total: number }>(`
      SELECT 
        COALESCE(
          SUM(CASE 
            WHEN tipo = 'compra' THEN monto 
            WHEN tipo = 'pago' THEN -monto 
            WHEN tipo = 'ajuste' THEN monto 
          END),
          0
        ) as total
      FROM movimientos_proveedores
    `)
    
    // Productos con stock bajo
    const stockBajo = await query(`
      SELECT id, nombre, categoria, stock_actual, stock_minimo
      FROM productos
      WHERE stock_actual <= stock_minimo
        AND estado = 'activo'
      ORDER BY stock_actual ASC
      LIMIT 10
    `)
    
    // Cuotas a cobrar próximas (próximos 7 días)
    const cuotasProximas = await query(`
      SELECT 
        cc.id,
        cc.monto_cuota,
        cc.fecha_primera_cuota,
        cc.frecuencia,
        cc.cuotas_pagadas,
        cc.cantidad_cuotas,
        c.nombre as cliente_nombre,
        c.telefono
      FROM cuotas_clientes cc
      JOIN clientes c ON cc.cliente_id = c.id
      WHERE cc.estado = 'activo'
      ORDER BY cc.fecha_primera_cuota ASC
      LIMIT 10
    `)
    
    // Notificaciones no leídas
    const notificaciones = await query(`
      SELECT *
      FROM notificaciones
      WHERE leida = FALSE
      ORDER BY fecha DESC, created_at DESC
      LIMIT 20
    `)
    
    return NextResponse.json({
      ventas_hoy: ventasHoy,
      ventas_mes: ventasMes,
      deuda_clientes: deudaClientes,
      deuda_proveedores: deudaProveedores,
      stock_bajo: stockBajo,
      cuotas_proximas: cuotasProximas,
      notificaciones: notificaciones
    })
  } catch (error) {
    console.error('[v0] Error fetching dashboard:', error)
    return NextResponse.json(
      { error: 'Error al obtener datos del dashboard' },
      { status: 500 }
    )
  }
}
