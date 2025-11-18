'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TrendingUp, DollarSign, ShoppingCart } from 'lucide-react'

export function ReportesGananciaPeriodo() {
  const [periodo, setPeriodo] = useState('mes')

  // Datos simulados - en producción vendrían de la API
  const stats = {
    total_ventas: 450000,
    total_ganancia: 135000,
    cantidad_ventas: 47,
    margen_promedio: 30
  }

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
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Resumen de Ganancias</CardTitle>
            <CardDescription>
              {'Análisis de rendimiento del período seleccionado'}
            </CardDescription>
          </div>
          <Select value={periodo} onValueChange={setPeriodo}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hoy">Hoy</SelectItem>
              <SelectItem value="semana">Esta Semana</SelectItem>
              <SelectItem value="mes">Este Mes</SelectItem>
              <SelectItem value="anio">Este Año</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <DollarSign className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Ventas</p>
                <p className="text-xl font-bold">{formatCurrency(stats.total_ventas)}</p>
              </div>
            </div>
          </div>
          
          <div className="rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Ganancia Total</p>
                <p className="text-xl font-bold text-accent">{formatCurrency(stats.total_ganancia)}</p>
              </div>
            </div>
          </div>
          
          <div className="rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <ShoppingCart className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Cantidad Ventas</p>
                <p className="text-xl font-bold">{stats.cantidad_ventas}</p>
              </div>
            </div>
          </div>
          
          <div className="rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Margen Promedio</p>
                <p className="text-xl font-bold">{stats.margen_promedio}%</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
