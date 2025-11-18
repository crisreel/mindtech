import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'
import { CuotaCliente } from '@/lib/types'

// GET - Listar cuotas con información del cliente
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const estado = searchParams.get('estado')
    const frecuencia = searchParams.get('frecuencia')
    
    let queryText = `
      SELECT 
        cc.*,
        c.nombre as cliente_nombre,
        c.telefono as cliente_telefono
      FROM cuotas_clientes cc
      JOIN clientes c ON cc.cliente_id = c.id
      WHERE 1=1
    `
    
    const params: any[] = []
    let paramIndex = 1
    
    if (estado && estado !== 'all') {
      queryText += ` AND cc.estado = $${paramIndex}`
      params.push(estado)
      paramIndex++
    }
    
    if (frecuencia && frecuencia !== 'all') {
      queryText += ` AND cc.frecuencia = $${paramIndex}`
      params.push(frecuencia)
      paramIndex++
    }
    
    queryText += ` ORDER BY cc.fecha_primera_cuota ASC, cc.estado ASC`
    
    const cuotas = await query(queryText, params)
    
    return NextResponse.json(cuotas)
  } catch (error) {
    console.error('[v0] Error fetching cuotas:', error)
    return NextResponse.json(
      { error: 'Error al obtener cuotas' },
      { status: 500 }
    )
  }
}
