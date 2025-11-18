'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp } from 'lucide-react'

export function ProductosPopulares() {
  const [productos, setProductos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/reportes/productos-mas-vendidos?limite=5')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProductos(data)
        } else {
          setProductos([])
        }
        setLoading(false)
      })
      .catch(err => {
        console.error('[v0] Error loading productos:', err)
        setLoading(false)
      })
  }, [])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    }).format(value)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Productos Más Vendidos</CardTitle>
        <CardDescription>
          {'Top 5 productos con mayor volumen de ventas'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="animate-pulse rounded-lg border border-border p-4">
                <div className="h-4 w-32 rounded bg-muted" />
              </div>
            ))
          ) : productos.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              {'No hay datos de ventas aún'}
            </p>
          ) : (
            productos.map((producto, index) => (
              <div
                key={producto.producto_id}
                className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/30"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-sm font-bold text-accent">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium">{producto.nombre}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {producto.categoria}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {producto.cantidad_total} vendidos
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-semibold">{formatCurrency(producto.total_vendido)}</p>
                  <p className="mt-1 flex items-center justify-end gap-1 text-xs text-accent">
                    <TrendingUp className="h-3 w-3" />
                    {formatCurrency(producto.ganancia_total)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
