import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'
import { Cliente } from '@/lib/types'

// GET - Listar todos los clientes
export async function GET() {
  try {
    const clientes = await query<Cliente>(`
      SELECT * FROM clientes 
      ORDER BY nombre ASC
    `)
    
    return NextResponse.json(clientes)
  } catch (error) {
    console.error('[v0] Error fetching clientes:', error)
    return NextResponse.json(
      { error: 'Error al obtener clientes' },
      { status: 500 }
    )
  }
}

// POST - Crear nuevo cliente
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nombre, telefono, email, direccion, notas } = body
    
    if (!nombre) {
      return NextResponse.json(
        { error: 'El nombre es requerido' },
        { status: 400 }
      )
    }
    
    const result = await query<Cliente>(`
      INSERT INTO clientes (nombre, telefono, email, direccion, notas)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `, [nombre, telefono, email, direccion, notas])
    
    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error('[v0] Error creating cliente:', error)
    return NextResponse.json(
      { error: 'Error al crear cliente' },
      { status: 500 }
    )
  }
}
