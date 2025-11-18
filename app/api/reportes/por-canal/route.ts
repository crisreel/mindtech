import { NextResponse } from 'next/server'
import { query } from '@/lib/db'
import { ResumenPorCanal } from '@/lib/types'

// GET - Reporte de ventas por canal
export async function GET() {
  try {
    const reporte = await query<ResumenPorCanal>(`
      SELECT 
        canal,
        COUNT(*) as cantidad_ventas,
        COALESCE(SUM(total_venta), 0) as total_ventas,
        COALESCE(SUM(ganancia), 0) as ganancia_total
      FROM ventas
      GROUP BY canal
      ORDER BY total_ventas DESC
    `)
    
    return NextResponse.json(reporte)
  } catch (error) {
    console.error('[v0] Error generating report:', error)
    return NextResponse.json(
      { error: 'Error al generar reporte' },
      { status: 500 }
    )
  }
}
