import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'
import { Producto } from '@/lib/types'

// GET - Listar todos los productos
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const categoria = searchParams.get('categoria')
    const estado = searchParams.get('estado')
    const busqueda = searchParams.get('q')
    
    let queryText = 'SELECT * FROM productos WHERE 1=1'
    const params: any[] = []
    let paramIndex = 1
    
    if (categoria && categoria !== 'all') {
      queryText += ` AND categoria = $${paramIndex}`
      params.push(categoria)
      paramIndex++
    }
    
    if (estado && estado !== 'all') {
      queryText += ` AND estado = $${paramIndex}`
      params.push(estado)
      paramIndex++
    }
    
    if (busqueda) {
      queryText += ` AND (nombre ILIKE $${paramIndex} OR descripcion ILIKE $${paramIndex})`
      params.push(`%${busqueda}%`)
      paramIndex++
    }
    
    queryText += ' ORDER BY nombre ASC'
    
    const productos = await query<Producto>(queryText, params)
    
    return NextResponse.json(productos)
  } catch (error) {
    console.error('[v0] Error fetching productos:', error)
    return NextResponse.json(
      { error: 'Error al obtener productos' },
      { status: 500 }
    )
  }
}

// POST - Crear nuevo producto
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nombre, categoria, descripcion, estado, stock_actual, stock_minimo, precio_venta, costo_base } = body
    
    if (!nombre) {
      return NextResponse.json(
        { error: 'El nombre es requerido' },
        { status: 400 }
      )
    }
    
    const result = await query<Producto>(`
      INSERT INTO productos (nombre, categoria, descripcion, estado, stock_actual, stock_minimo, costo_base, precio_venta)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `, [
      nombre,
      categoria,
      descripcion,
      estado || 'activo',
      stock_actual || 0,
      stock_minimo || 0,
      costo_base ?? 0,
      precio_venta ?? 0,
    ])
    
    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error('[v0] Error creating producto:', error)
    return NextResponse.json(
      { error: 'Error al crear producto' },
      { status: 500 }
    )
  }
}
