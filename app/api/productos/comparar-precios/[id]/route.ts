import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'

type RouteContext = {
  params: Promise<{ id: string }>
}

// GET - Comparar precios de un producto entre proveedores
export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    
    const resultado = await query(`
      SELECT 
        pp.proveedor_id,
        prov.nombre as proveedor_nombre,
        pp.costo,
        pp.ultima_compra,
        pp.es_proveedor_preferido,
        p.nombre as producto_nombre,
        p.categoria
      FROM proveedores_productos pp
      JOIN proveedores prov ON pp.proveedor_id = prov.id
      JOIN productos p ON pp.producto_id = p.id
      WHERE pp.producto_id = $1
      ORDER BY pp.costo ASC
    `, [id])
    
    if (resultado.length === 0) {
      return NextResponse.json(
        { error: 'No se encontraron proveedores para este producto' },
        { status: 404 }
      )
    }
    
    // Marcar el proveedor más barato
    const costoMinimo = resultado[0].costo
    const proveedoresConComparacion = resultado.map((prov: any) => ({
      ...prov,
      es_mas_barato: prov.costo === costoMinimo,
      diferencia_porcentual: ((prov.costo - costoMinimo) / costoMinimo * 100).toFixed(2)
    }))
    
    return NextResponse.json({
      producto_id: parseInt(id),
      producto_nombre: resultado[0].producto_nombre,
      categoria: resultado[0].categoria,
      proveedores: proveedoresConComparacion
    })
  } catch (error) {
    console.error('[v0] Error comparing prices:', error)
    return NextResponse.json(
      { error: 'Error al comparar precios' },
      { status: 500 }
    )
  }
}
