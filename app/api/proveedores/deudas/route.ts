import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'

// GET - Obtener deudas con todos los proveedores
export async function GET() {
  try {
    const deudas = await query(`
      SELECT 
        p.id,
        p.nombre,
        p.contacto,
        COALESCE(
          SUM(CASE 
            WHEN m.tipo = 'compra' THEN m.monto 
            WHEN m.tipo = 'pago' THEN -m.monto 
            WHEN m.tipo = 'ajuste' THEN m.monto 
          END),
          0
        ) as saldo,
        COUNT(m.id) as cantidad_movimientos
      FROM proveedores p
      LEFT JOIN movimientos_proveedores m ON p.id = m.proveedor_id
      GROUP BY p.id, p.nombre, p.contacto
      HAVING COALESCE(
        SUM(CASE 
          WHEN m.tipo = 'compra' THEN m.monto 
          WHEN m.tipo = 'pago' THEN -m.monto 
          WHEN m.tipo = 'ajuste' THEN m.monto 
        END),
        0
      ) <> 0
      ORDER BY saldo DESC
    `)
    
    return NextResponse.json(deudas)
  } catch (error) {
    console.error('[v0] Error fetching deudas:', error)
    return NextResponse.json(
      { error: 'Error al obtener deudas' },
      { status: 500 }
    )
  }
}

// POST - registrar nueva deuda (movimiento tipo 'compra')
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { proveedor_id, monto, fecha, descripcion } = body

    if (!proveedor_id || !monto || !fecha) {
      return NextResponse.json(
        { error: 'proveedor_id, monto y fecha son requeridos' },
        { status: 400 }
      )
    }

    await query(
      `
      INSERT INTO movimientos_proveedores (
        proveedor_id,
        tipo,
        monto,
        fecha,
        descripcion
      )
      VALUES ($1, 'compra', $2, $3, $4)
    `,
      [proveedor_id, monto, fecha, descripcion || null]
    )

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (error) {
    console.error('[v0] Error creating deuda proveedor:', error)
    return NextResponse.json(
      { error: 'Error al crear deuda' },
      { status: 500 }
    )
  }
}
