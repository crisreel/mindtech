import { NextRequest, NextResponse } from 'next/server'
import { query, transaction } from '@/lib/db'

type RouteContext = {
  params: Promise<{ id: string }>
}

// GET - Listar pagos de una cuota
export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    
    const pagos = await query(`
      SELECT * FROM cuotas_pagos
      WHERE cuota_cliente_id = $1
      ORDER BY numero_cuota ASC
    `, [id])
    
    return NextResponse.json(pagos)
  } catch (error) {
    console.error('[v0] Error fetching pagos:', error)
    return NextResponse.json(
      { error: 'Error al obtener pagos' },
      { status: 500 }
    )
  }
}

// POST - Registrar nuevo pago de cuota
export async function POST(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    const body = await request.json()
    const { numero_cuota, fecha_pago, monto_pagado, medio_pago, notas } = body
    
    const result = await transaction(async (client) => {
      // Insertar el pago
      const pagoResult = await client.query(`
        INSERT INTO cuotas_pagos (
          cuota_cliente_id, numero_cuota, fecha_pago,
          monto_pagado, medio_pago, notas
        )
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `, [id, numero_cuota, fecha_pago, monto_pagado, medio_pago, notas])
      
      // Actualizar contador de cuotas pagadas
      await client.query(`
        UPDATE cuotas_clientes
        SET cuotas_pagadas = cuotas_pagadas + 1
        WHERE id = $1
      `, [id])
      
      // Verificar si se completó el plan
      const cuotaInfo = await client.query(`
        SELECT cantidad_cuotas, cuotas_pagadas
        FROM cuotas_clientes
        WHERE id = $1
      `, [id])
      
      if (cuotaInfo.rows[0].cuotas_pagadas >= cuotaInfo.rows[0].cantidad_cuotas) {
        await client.query(`
          UPDATE cuotas_clientes
          SET estado = 'completado'
          WHERE id = $1
        `, [id])
      }
      
      return pagoResult.rows[0]
    })
    
    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error('[v0] Error creating pago:', error)
    return NextResponse.json(
      { error: 'Error al registrar pago' },
      { status: 500 }
    )
  }
}
