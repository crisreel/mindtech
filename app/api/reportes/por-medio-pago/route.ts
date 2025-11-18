import { NextResponse } from 'next/server'
import { query } from '@/lib/db'
import { ResumenPorMedioPago } from '@/lib/types'

// GET - Reporte de ventas por medio de pago
export async function GET() {
  try {
    const reporte = await query<ResumenPorMedioPago>(`
      SELECT 
        medio_pago,
        COUNT(*) as cantidad_ventas,
        COALESCE(SUM(total_venta), 0) as total_ventas,
        COALESCE(SUM(ganancia), 0) as ganancia_total
      FROM ventas
      GROUP BY medio_pago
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
