'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart, DollarSign, TrendingUp, Clock, CreditCard } from 'lucide-react'
import type { Venta } from '@/lib/types'

interface VentaExtended extends Venta {
  cliente_nombre?: string
  cantidad_productos?: number
}

export function VentasList() {
  const [ventas, setVentas] = useState<VentaExtended[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/ventas')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setVentas(data)
        } else {
          setVentas([])
        }
        setLoading(false)
      })
      .catch(err => {
        console.error('[v0] Error loading ventas:', err)
        setLoading(false)
      })
  }, [])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(value)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date))
  }

  const getCanalBadge = (canal: string) => {
    return canal === 'mercado_libre' ? 'Mercado Libre' : 'Local'
  }

  const getMedioPagoBadge = (medio: string) => {
    const map: Record<string, string> = {
      'efectivo': 'Efectivo',
      'mercado_pago': 'Mercado Pago',
      'transferencia': 'Transferencia',
      'otro': 'Otro'
    }
    return map[medio] || medio
  }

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

  if (ventas.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <ShoppingCart className="h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">{'No hay ventas registradas'}</p>
          <Button className="mt-4" variant="outline">
            {'Registrar primera venta'}
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {ventas.map((venta) => (
        <Card key={venta.id} className="transition-shadow hover:shadow-md">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <ShoppingCart className="h-5 w-5 text-accent" />
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">Venta #{venta.id}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {getCanalBadge(venta.canal)}
                      </Badge>
                      {venta.es_en_cuotas && (
                        <Badge variant="outline" className="text-xs">
                          En Cuotas
                        </Badge>
                      )}
                    </div>
                    
                    <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {formatDate(venta.fecha)}
                      </span>
                      
                      <span className="flex items-center gap-1">
                        <CreditCard className="h-3.5 w-3.5" />
                        {getMedioPagoBadge(venta.medio_pago)}
                      </span>
                      
                      {venta.cliente_nombre && (
                        <span>Cliente: {venta.cliente_nombre}</span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 grid grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Total Venta</p>
                    <p className="mt-1 text-lg font-semibold">
                      {formatCurrency(venta.total_venta)}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-muted-foreground">Total Costo</p>
                    <p className="mt-1 text-lg font-medium text-muted-foreground">
                      {formatCurrency(venta.total_costo)}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-muted-foreground">Ganancia</p>
                    <p className="mt-1 flex items-center gap-1 text-lg font-semibold text-accent">
                      <TrendingUp className="h-4 w-4" />
                      {formatCurrency(venta.ganancia)}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-muted-foreground">Margen</p>
                    <p className="mt-1 text-lg font-medium">
                      {((venta.ganancia / venta.total_venta) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>
              
              <Button variant="outline" size="sm">
                Ver Detalle
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
