import { NextRequest, NextResponse } from 'next/server'
import { query, queryOne } from '@/lib/db'
import { Venta, VentaDetalle } from '@/lib/types'

type RouteContext = {
  params: Promise<{ id: string }>
}

// GET - Obtener detalle completo de una venta
export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    
    const venta = await queryOne<Venta>(`
      SELECT 
        v.*,
        c.nombre as cliente_nombre,
        c.telefono as cliente_telefono
      FROM ventas v
      LEFT JOIN clientes c ON v.cliente_id = c.id
      WHERE v.id = $1
    `, [id])
    
    if (!venta) {
      return NextResponse.json(
        { error: 'Venta no encontrada' },
        { status: 404 }
      )
    }
    
    const detalle = await query<VentaDetalle>(`
      SELECT 
        vd.*,
        p.nombre as producto_nombre,
        p.categoria as producto_categoria,
        prov.nombre as proveedor_nombre
      FROM ventas_detalle vd
      JOIN productos p ON vd.producto_id = p.id
      LEFT JOIN proveedores prov ON vd.proveedor_id = prov.id
      WHERE vd.venta_id = $1
    `, [id])
    
    return NextResponse.json({
      ...venta,
      productos: detalle
    })
  } catch (error) {
    console.error('[v0] Error fetching venta:', error)
    return NextResponse.json(
      { error: 'Error al obtener venta' },
      { status: 500 }
    )
  }
}
