import { NextRequest, NextResponse } from 'next/server'
import { query, queryOne } from '@/lib/db'
import { Proveedor } from '@/lib/types'

type RouteContext = {
  params: Promise<{ id: string }>
}

// GET - Obtener un proveedor con sus productos y deuda
export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    
    const proveedor = await queryOne<Proveedor>(`
      SELECT * FROM proveedores WHERE id = $1
    `, [id])
    
    if (!proveedor) {
      return NextResponse.json(
        { error: 'Proveedor no encontrado' },
        { status: 404 }
      )
    }
    
    // Obtener productos del proveedor
    const productos = await query(`
      SELECT 
        pp.*,
        p.nombre as producto_nombre,
        p.categoria,
        p.stock_actual
      FROM proveedores_productos pp
      JOIN productos p ON pp.producto_id = p.id
      WHERE pp.proveedor_id = $1
      ORDER BY p.nombre ASC
    `, [id])
    
    // Calcular deuda con el proveedor
    const deuda = await queryOne<{ saldo: number }>(`
      SELECT 
        COALESCE(
          SUM(CASE 
            WHEN tipo = 'compra' THEN monto 
            WHEN tipo = 'pago' THEN -monto 
            WHEN tipo = 'ajuste' THEN monto 
          END),
          0
        ) as saldo
      FROM movimientos_proveedores
      WHERE proveedor_id = $1
    `, [id])
    
    return NextResponse.json({
      ...proveedor,
      productos,
      deuda: deuda?.saldo || 0
    })
  } catch (error) {
    console.error('[v0] Error fetching proveedor:', error)
    return NextResponse.json(
      { error: 'Error al obtener proveedor' },
      { status: 500 }
    )
  }
}

// PUT - Actualizar proveedor
export async function PUT(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    const body = await request.json()
    const { nombre, contacto, telefono, email, notas } = body
    
    const result = await query<Proveedor>(`
      UPDATE proveedores 
      SET nombre = $1, contacto = $2, telefono = $3, email = $4, notas = $5
      WHERE id = $6
      RETURNING *
    `, [nombre, contacto, telefono, email, notas, id])
    
    if (result.length === 0) {
      return NextResponse.json(
        { error: 'Proveedor no encontrado' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(result[0])
  } catch (error) {
    console.error('[v0] Error updating proveedor:', error)
    return NextResponse.json(
      { error: 'Error al actualizar proveedor' },
      { status: 500 }
    )
  }
}

// DELETE - Eliminar proveedor
export async function DELETE(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    
    await query('DELETE FROM proveedores WHERE id = $1', [id])
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[v0] Error deleting proveedor:', error)
    return NextResponse.json(
      { error: 'Error al eliminar proveedor' },
      { status: 500 }
    )
  }
}
