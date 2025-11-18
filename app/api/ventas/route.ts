import { NextRequest, NextResponse } from 'next/server'
import { query, transaction } from '@/lib/db'
import { CreateVentaDTO, Venta } from '@/lib/types'

// GET - Listar ventas con filtros opcionales
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const fechaInicio = searchParams.get('fechaInicio')
    const fechaFin = searchParams.get('fechaFin')
    const canal = searchParams.get('canal')
    const medioPago = searchParams.get('medioPago')
    
    let queryText = `
      SELECT 
        v.*,
        c.nombre as cliente_nombre,
        COUNT(vd.id) as cantidad_productos
      FROM ventas v
      LEFT JOIN clientes c ON v.cliente_id = c.id
      LEFT JOIN ventas_detalle vd ON v.id = vd.venta_id
      WHERE 1=1
    `
    
    const params: any[] = []
    let paramIndex = 1
    
    if (fechaInicio) {
      queryText += ` AND v.fecha >= $${paramIndex}`
      params.push(fechaInicio)
      paramIndex++
    }
    
    if (fechaFin) {
      queryText += ` AND v.fecha <= $${paramIndex}`
      params.push(fechaFin)
      paramIndex++
    }
    
    if (canal) {
      queryText += ` AND v.canal = $${paramIndex}`
      params.push(canal)
      paramIndex++
    }
    
    if (medioPago) {
      queryText += ` AND v.medio_pago = $${paramIndex}`
      params.push(medioPago)
      paramIndex++
    }
    
    queryText += ` GROUP BY v.id, c.nombre ORDER BY v.fecha DESC LIMIT 100`
    
    const ventas = await query(queryText, params)
    
    return NextResponse.json(ventas)
  } catch (error) {
    console.error('[v0] Error fetching ventas:', error)
    return NextResponse.json(
      { error: 'Error al obtener ventas' },
      { status: 500 }
    )
  }
}

// POST - Crear nueva venta con detalle
export async function POST(request: NextRequest) {
  try {
    const body: CreateVentaDTO = await request.json()
    
    if (!body.productos || body.productos.length === 0) {
      return NextResponse.json(
        { error: 'Debe incluir al menos un producto' },
        { status: 400 }
      )
    }
    
    // Calcular totales
    const totalCosto = body.productos.reduce(
      (sum, p) => sum + (p.cantidad * p.costo_unitario),
      0
    )
    const totalVenta = body.productos.reduce(
      (sum, p) => sum + (p.cantidad * p.precio_unitario),
      0
    )
    
    const result = await transaction(async (client) => {
      // Insertar venta
      const ventaResult = await client.query(`
        INSERT INTO ventas (
          fecha, cliente_id, canal, medio_pago, total_costo, total_venta,
          es_en_cuotas, fecha_liquidacion, notas
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *
      `, [
        body.fecha,
        body.cliente_id || null,
        body.canal,
        body.medio_pago,
        totalCosto,
        totalVenta,
        body.es_en_cuotas,
        body.fecha_liquidacion || null,
        body.notas || null
      ])
      
      const venta = ventaResult.rows[0]
      
      // Insertar detalle de venta
      for (const producto of body.productos) {
        await client.query(`
          INSERT INTO ventas_detalle (
            venta_id, producto_id, proveedor_id, cantidad,
            costo_unitario, precio_unitario
          )
          VALUES ($1, $2, $3, $4, $5, $6)
        `, [
          venta.id,
          producto.producto_id,
          producto.proveedor_id || null,
          producto.cantidad,
          producto.costo_unitario,
          producto.precio_unitario
        ])
        
        // Actualizar stock del producto
        await client.query(`
          UPDATE productos 
          SET stock_actual = stock_actual - $1
          WHERE id = $2
        `, [producto.cantidad, producto.producto_id])
      }
      
      // Si es en cuotas, crear plan de cuotas
      if (body.es_en_cuotas && body.cuotas && body.cliente_id) {
        await client.query(`
          INSERT INTO cuotas_clientes (
            venta_id, cliente_id, cantidad_cuotas, frecuencia,
            monto_cuota, fecha_primera_cuota
          )
          VALUES ($1, $2, $3, $4, $5, $6)
        `, [
          venta.id,
          body.cliente_id,
          body.cuotas.cantidad_cuotas,
          body.cuotas.frecuencia,
          body.cuotas.monto_cuota,
          body.cuotas.fecha_primera_cuota
        ])
      }
      
      return venta
    })
    
    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error('[v0] Error creating venta:', error)
    return NextResponse.json(
      { error: 'Error al crear venta' },
      { status: 500 }
    )
  }
}
