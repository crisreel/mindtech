import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'
import { Proveedor } from '@/lib/types'

// GET - Listar todos los proveedores
export async function GET() {
  try {
    const proveedores = await query<Proveedor>(`
      SELECT * FROM proveedores 
      ORDER BY nombre ASC
    `)
    
    return NextResponse.json(proveedores)
  } catch (error) {
    console.error('[v0] Error fetching proveedores:', error)
    return NextResponse.json(
      { error: 'Error al obtener proveedores' },
      { status: 500 }
    )
  }
}

// POST - Crear nuevo proveedor
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nombre, contacto, telefono, email, notas } = body
    
    if (!nombre) {
      return NextResponse.json(
        { error: 'El nombre es requerido' },
        { status: 400 }
      )
    }
    
    const result = await query<Proveedor>(`
      INSERT INTO proveedores (nombre, contacto, telefono, email, notas)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `, [nombre, contacto, telefono, email, notas])
    
    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error('[v0] Error creating proveedor:', error)
    return NextResponse.json(
      { error: 'Error al crear proveedor' },
      { status: 500 }
    )
  }
}
