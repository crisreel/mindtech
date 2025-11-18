'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Phone, Mail, ExternalLink } from 'lucide-react'
import type { Proveedor } from '@/lib/types'

export function ProveedoresList() {
  const [proveedores, setProveedores] = useState<Proveedor[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/proveedores')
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
        console.error('[v0] Error loading proveedores:', err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map(i => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-5 w-32 rounded bg-muted" />
              <div className="mt-2 h-4 w-24 rounded bg-muted" />
            </CardHeader>
          </Card>
        ))}
      </div>
    )
  }

  if (proveedores.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <p className="text-muted-foreground">{'No hay proveedores registrados'}</p>
          <Button className="mt-4" variant="outline">
            {'Agregar primer proveedor'}
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {proveedores.map((proveedor) => (
        <Card key={proveedor.id} className="transition-shadow hover:shadow-md">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">{proveedor.nombre}</CardTitle>
                {proveedor.contacto && (
                  <CardDescription className="mt-1">{proveedor.contacto}</CardDescription>
                )}
              </div>
              <Button variant="ghost" size="icon">
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-3">
            {proveedor.telefono && (
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{proveedor.telefono}</span>
              </div>
            )}
            
            {proveedor.email && (
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="truncate">{proveedor.email}</span>
              </div>
            )}
            
            {proveedor.notas && (
              <p className="text-xs text-muted-foreground line-clamp-2">
                {proveedor.notas}
              </p>
            )}
            
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" className="flex-1">
                {'Ver productos'}
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                {'Ver deudas'}
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
