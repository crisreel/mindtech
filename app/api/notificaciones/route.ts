import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'
import { Notificacion } from '@/lib/types'

// GET - Listar notificaciones
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const leida = searchParams.get('leida')
    
    let queryText = 'SELECT * FROM notificaciones WHERE 1=1'
    const params: any[] = []
    
    if (leida !== null) {
      queryText += ' AND leida = $1'
      params.push(leida === 'true')
    }
    
    queryText += ' ORDER BY fecha DESC, created_at DESC LIMIT 50'
    
    const notificaciones = await query<Notificacion>(queryText, params)
    
    return NextResponse.json(notificaciones)
  } catch (error) {
    console.error('[v0] Error fetching notificaciones:', error)
    return NextResponse.json(
      { error: 'Error al obtener notificaciones' },
      { status: 500 }
    )
  }
}

// POST - Crear nueva notificación
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { tipo, titulo, mensaje, entidad_tipo, entidad_id, fecha } = body
    
    const result = await query<Notificacion>(`
      INSERT INTO notificaciones (tipo, titulo, mensaje, entidad_tipo, entidad_id, fecha)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `, [tipo, titulo, mensaje, entidad_tipo, entidad_id, fecha || new Date()])
    
    // En producción, aquí se emitiría el evento Socket.IO
    // io.emit('notificacion:nueva', result[0])
    
    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error('[v0] Error creating notificacion:', error)
    return NextResponse.json(
      { error: 'Error al crear notificación' },
      { status: 500 }
    )
  }
}
