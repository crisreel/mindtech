'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Calendar, User, Phone, DollarSign } from 'lucide-react'
import type { CuotaCliente } from '@/lib/types'

interface CuotaExtended extends CuotaCliente {
  cliente_nombre?: string
  cliente_telefono?: string
  venta_id_ref?: number
}

export function CuotasList() {
  const [cuotas, setCuotas] = useState<CuotaExtended[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/cuotas')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setCuotas(data)
        } else {
          setCuotas([])
        }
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
      currency: 'ARS'
    }).format(value)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(new Date(date))
  }

  const getEstadoBadge = (estado: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive'> = {
      'activo': 'default',
      'completado': 'secondary',
      'vencido': 'destructive'
    }
    return variants[estado] || 'default'
  }

  const calcularProgresoporcentaje = (cuota: CuotaExtended) => {
    return (cuota.cuotas_pagadas / cuota.cantidad_cuotas) * 100
  }

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2].map(i => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-5 w-32 rounded bg-muted" />
            </CardHeader>
          </Card>
        ))}
      </div>
    )
  }

  if (cuotas.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <p className="text-muted-foreground">{'No hay planes de cuotas activos'}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {cuotas.map((cuota) => (
        <Card key={cuota.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">{cuota.cliente_nombre}</CardTitle>
                <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                  {cuota.cliente_telefono && (
                    <span className="flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5" />
                      {cuota.cliente_telefono}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    Venta #{cuota.venta_id}
                  </span>
                </div>
              </div>
              <Badge variant={getEstadoBadge(cuota.estado)}>
                {cuota.estado === 'activo' ? 'Activo' : cuota.estado === 'completado' ? 'Completado' : 'Vencido'}
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progreso</span>
                <span className="font-medium">
                  {cuota.cuotas_pagadas} de {cuota.cantidad_cuotas} cuotas
                </span>
              </div>
              <Progress value={calcularProgresoporcentaje(cuota)} className="h-2" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Monto por Cuota</p>
                <p className="mt-1 text-lg font-semibold">
                  {formatCurrency(cuota.monto_cuota)}
                </p>
              </div>
              
              <div>
                <p className="text-xs text-muted-foreground">Saldo Restante</p>
                <p className="mt-1 text-lg font-semibold text-destructive">
                  {formatCurrency(cuota.saldo_total)}
                </p>
              </div>
            </div>
            
            <div className="space-y-2 rounded-lg border border-border bg-muted/30 p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Frecuencia:</span>
                <span className="font-medium capitalize">{cuota.frecuencia}</span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Primera Cuota:</span>
                <span className="font-medium">{formatDate(cuota.fecha_primera_cuota)}</span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Cuotas Pendientes:</span>
                <span className="font-medium">{cuota.cuotas_pendientes}</span>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                Ver Pagos
              </Button>
              <Button size="sm" className="flex-1">
                Registrar Pago
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
