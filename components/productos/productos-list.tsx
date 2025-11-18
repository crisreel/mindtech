'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Package, TrendingUp, AlertCircle } from 'lucide-react'
import type { Producto } from '@/lib/types'
import { EditarProductoDialog } from '@/components/productos/editar-producto-dialog'

export function ProductosList() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/productos')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProductos(data)
        } else {
          setProductos([])
        }
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map(i => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-5 w-48 rounded bg-muted" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {productos.map((producto) => {
        const stockBajo = producto.stock_actual <= producto.stock_minimo
        const precio =
          producto.precio_venta !== undefined && producto.precio_venta !== null
            ? Number(producto.precio_venta)
            : null
        const costo =
          producto.costo_base !== undefined && producto.costo_base !== null
            ? Number(producto.costo_base)
            : null
        const margen =
          precio !== null && costo !== null && precio > 0
            ? ((precio - costo) / precio) * 100
            : null
        
        return (
          <Card key={producto.id} className="transition-shadow hover:shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                    <Package className="h-6 w-6 text-muted-foreground" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold">{producto.nombre}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {producto.categoria}
                      </Badge>
                      {producto.estado === 'inactivo' && (
                        <Badge variant="outline" className="text-xs">
                          Inactivo
                        </Badge>
                      )}
                    </div>
                    
                    {producto.descripcion && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {producto.descripcion}
                      </p>
                    )}
                    
                    <div className="mt-3 flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Stock:</span>
                        <span className={`text-sm font-medium ${stockBajo ? 'text-destructive' : ''}`}>
                          {producto.stock_actual} unidades
                        </span>
                        {stockBajo && (
                          <AlertCircle className="h-4 w-4 text-destructive" />
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Mínimo:</span>
                        <span className="text-sm font-medium">
                          {producto.stock_minimo}
                        </span>
                      </div>
                      {precio !== null && (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">Precio:</span>
                          <span className="text-sm font-medium">
                            ${precio.toFixed(2)}
                          </span>
                          {margen != null && (
                            <span className="text-xs text-green-600">
                              (+{margen.toFixed(1)}%)
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/productos/comparar-precios/${producto.id}`}>
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Comparar Precios
                    </Link>
                  </Button>
                  <EditarProductoDialog producto={producto} />
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
