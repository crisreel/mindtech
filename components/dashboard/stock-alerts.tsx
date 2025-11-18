'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, Package } from 'lucide-react'

export function StockAlerts() {
  const [productos, setProductos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/reportes/dashboard')
      .then(res => res.json())
      .then(data => {
        const items = Array.isArray(data?.stock_bajo) ? data.stock_bajo : []
        setProductos(items)
        setLoading(false)
      })
      .catch(err => {
        console.error('[v0] Error loading stock alerts:', err)
        setLoading(false)
      })
  }, [])

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Alertas de Stock</CardTitle>
            <CardDescription>
              {'Productos que requieren reabastecimiento'}
            </CardDescription>
          </div>
          {productos.length > 0 && (
            <Badge variant="destructive" className="gap-1">
              <AlertTriangle className="h-3 w-3" />
              {productos.length}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="animate-pulse rounded-lg border border-border p-3">
                <div className="h-4 w-32 rounded bg-muted" />
              </div>
            ))
          ) : productos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8">
              <Package className="h-12 w-12 text-muted-foreground" />
              <p className="mt-2 text-sm text-muted-foreground">
                {'No hay alertas de stock'}
              </p>
            </div>
          ) : (
            productos.map((producto) => (
              <div
                key={producto.id}
                className="flex items-center justify-between rounded-lg border border-orange-500/20 bg-orange-500/5 p-3"
              >
                <div>
                  <p className="font-medium">{producto.nombre}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {producto.categoria}
                    </Badge>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-sm font-semibold text-orange-500">
                    {producto.stock_actual} / {producto.stock_minimo}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Stock actual / mínimo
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
