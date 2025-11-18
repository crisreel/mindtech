import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'
import { ProductoMasVendido } from '@/lib/types'

// GET - Ranking de productos más vendidos
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const limite = parseInt(searchParams.get('limite') || '10')
    
    const reporte = await query<ProductoMasVendido>(`
      SELECT 
        p.id as producto_id,
        p.nombre,
        p.categoria,
        COALESCE(SUM(vd.cantidad), 0) as cantidad_total,
        COALESCE(SUM(vd.subtotal_venta), 0) as total_vendido,
        COALESCE(SUM(vd.subtotal_venta - vd.subtotal_costo), 0) as ganancia_total
      FROM productos p
      LEFT JOIN ventas_detalle vd ON p.id = vd.producto_id
      GROUP BY p.id, p.nombre, p.categoria
      HAVING SUM(vd.cantidad) > 0
      ORDER BY cantidad_total DESC, total_vendido DESC
      LIMIT $1
    `, [limite])
    
    return NextResponse.json(reporte)
  } catch (error) {
    console.error('[v0] Error generating report:', error)
    return NextResponse.json(
      { error: 'Error al generar reporte' },
      { status: 500 }
    )
  }
}
