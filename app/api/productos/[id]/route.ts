import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'
import { Producto } from '@/lib/types'

type RouteContext = {
  params: Promise<{ id: string }>
}

export async function PUT(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    const body = await request.json()
    const { nombre, categoria, descripcion, estado, stock_actual, stock_minimo, costo_base, precio_venta } = body

    const result = await query<Producto>(`
      UPDATE productos
      SET
        nombre = $1,
        categoria = $2,
        descripcion = $3,
        estado = $4,
        stock_actual = $5,
        stock_minimo = $6,
        costo_base = $7,
        precio_venta = $8,
        updated_at = now()
      WHERE id = $9
      RETURNING *
    `, [
      nombre,
      categoria,
      descripcion,
      estado,
      stock_actual,
      stock_minimo,
      costo_base,
      precio_venta,
      id,
    ])

    if (result.length === 0) {
      return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 })
    }

    return NextResponse.json(result[0])
  } catch (error) {
    console.error('[v0] Error updating producto:', error)
    return NextResponse.json({ error: 'Error al actualizar producto' }, { status: 500 })
  }
}


