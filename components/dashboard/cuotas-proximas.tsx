'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Phone } from 'lucide-react'

export function CuotasProximas() {
  const [cuotas, setCuotas] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/reportes/dashboard')
      .then(res => res.json())
      .then(data => {
        const items = Array.isArray(data?.cuotas_proximas) ? data.cuotas_proximas : []
        setCuotas(items)
        setLoading(false)
      })
      .catch(err => {
        console.error('[v0] Error loading cuotas:', err)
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

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-AR', {
      day: '2-digit',
      month: 'short'
    }).format(new Date(date))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cuotas a Cobrar</CardTitle>
        <CardDescription>
          {'Próximas cuotas pendientes de pago'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="animate-pulse rounded-lg border border-border p-3">
                <div className="h-4 w-32 rounded bg-muted" />
              </div>
            ))
          ) : cuotas.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              {'No hay cuotas próximas'}
            </p>
          ) : (
            cuotas.map((cuota) => (
              <div
                key={cuota.id}
                className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-muted/30"
              >
                <div className="flex-1">
                  <p className="font-medium">{cuota.cliente_nombre}</p>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    {cuota.telefono && (
                      <span className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {cuota.telefono}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(cuota.fecha_primera_cuota)}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {cuota.frecuencia}
                    </Badge>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-semibold">{formatCurrency(cuota.monto_cuota)}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {cuota.cuotas_pagadas}/{cuota.cantidad_cuotas}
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
