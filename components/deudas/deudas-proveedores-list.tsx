'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Building2, DollarSign } from 'lucide-react'

export function DeudasProveedoresList() {
  const [proveedores, setProveedores] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/proveedores/deudas')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProveedores(data)
        } else {
          setProveedores([])
        }
        setLoading(false)
      })
      .catch(err => {
        console.error('[v0] Error loading deudas:', err)
        setLoading(false)
      })
  }, [])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(value)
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

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {proveedores.map((proveedor) => (
        <Card key={proveedor.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                  <Building2 className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <CardTitle className="text-base">{proveedor.nombre}</CardTitle>
                  {proveedor.contacto && (
                    <p className="mt-1 text-sm text-muted-foreground">{proveedor.contacto}</p>
                  )}
                </div>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <p className="text-xs text-muted-foreground">Saldo Actual</p>
              <p className={`mt-1 text-2xl font-bold ${proveedor.saldo > 0 ? 'text-destructive' : 'text-green-600'}`}>
                {formatCurrency(Math.abs(proveedor.saldo))}
              </p>
              {proveedor.saldo > 0 ? (
                <Badge variant="destructive" className="mt-2 text-xs">
                  Deuda Pendiente
                </Badge>
              ) : (
                <Badge variant="secondary" className="mt-2 text-xs">
                  Sin Deuda
                </Badge>
              )}
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                Ver Movimientos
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
