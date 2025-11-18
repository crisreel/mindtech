'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { TrendingUp, DollarSign, ShoppingCart, AlertCircle, Users, Package } from 'lucide-react'
import { useRealtimeEvent } from '@/lib/realtime'

export function DashboardStats() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const loadStats = () => {
    fetch('/api/reportes/dashboard')
      .then(res => res.json())
      .then(data => {
        setStats(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('[v0] Error loading dashboard stats:', err)
        setLoading(false)
      })
  }

  useEffect(() => {
    loadStats()
  }, [])

  useRealtimeEvent('venta:created', (data) => {
    console.log('[v0] Nueva venta creada, actualizando dashboard...', data)
    loadStats()
  })

  useRealtimeEvent('cuota:pago_registrado', (data) => {
    console.log('[v0] Pago registrado, actualizando dashboard...', data)
    loadStats()
  })

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    }).format(value)
  }

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-12 rounded bg-muted" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
              <DollarSign className="h-5 w-5 text-accent" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-muted-foreground">Ventas Hoy</p>
            <p className="mt-1 text-xl font-bold">
              {formatCurrency(stats?.ventas_hoy?.total || 0)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {stats?.ventas_hoy?.cantidad || 0} ventas
            </p>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
              <TrendingUp className="h-5 w-5 text-accent" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-muted-foreground">Ganancia Hoy</p>
            <p className="mt-1 text-xl font-bold text-accent">
              {formatCurrency(stats?.ventas_hoy?.ganancia || 0)}
            </p>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
              <ShoppingCart className="h-5 w-5 text-accent" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-muted-foreground">Ventas del Mes</p>
            <p className="mt-1 text-xl font-bold">
              {formatCurrency(stats?.ventas_mes?.total || 0)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {stats?.ventas_mes?.cantidad || 0} ventas
            </p>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
              <Users className="h-5 w-5 text-destructive" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-muted-foreground">Deuda Clientes</p>
            <p className="mt-1 text-xl font-bold text-destructive">
              {formatCurrency(stats?.deuda_clientes?.total || 0)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {stats?.deuda_clientes?.cantidad || 0} planes
            </p>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
              <Package className="h-5 w-5 text-destructive" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-muted-foreground">Deuda Proveedores</p>
            <p className="mt-1 text-xl font-bold text-destructive">
              {formatCurrency(stats?.deuda_proveedores?.total || 0)}
            </p>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10">
              <AlertCircle className="h-5 w-5 text-orange-500" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-muted-foreground">Stock Bajo</p>
            <p className="mt-1 text-xl font-bold text-orange-500">
              {stats?.stock_bajo?.length || 0}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">productos</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
