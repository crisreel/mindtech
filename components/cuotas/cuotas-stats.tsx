'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { DollarSign, Users, AlertCircle, CheckCircle } from 'lucide-react'

export function CuotasStats() {
  const [stats] = useState({
    deuda_total: 0,
    clientes_activos: 0,
    cuotas_vencidas: 0,
    cuotas_proximas: 0
  })

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(value)
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Deuda Total</p>
              <p className="mt-2 text-2xl font-bold">
                {formatCurrency(stats.deuda_total)}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
              <DollarSign className="h-6 w-6 text-accent" />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Clientes Activos</p>
              <p className="mt-2 text-2xl font-bold">{stats.clientes_activos}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
              <Users className="h-6 w-6 text-accent" />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Cuotas Vencidas</p>
              <p className="mt-2 text-2xl font-bold text-destructive">
                {stats.cuotas_vencidas}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
              <AlertCircle className="h-6 w-6 text-destructive" />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Próximas 7 días</p>
              <p className="mt-2 text-2xl font-bold">{stats.cuotas_proximas}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
              <CheckCircle className="h-6 w-6 text-accent" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
