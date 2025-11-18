'use client'

import { useState, useEffect } from 'react'
import { Bell } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useRealtimeEvent } from '@/lib/realtime'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export function NotificacionesBadge() {
  const [count, setCount] = useState(0)
  const [notificaciones, setNotificaciones] = useState<any[]>([])

  const cargarNotificaciones = () => {
    fetch('/api/notificaciones?leida=false')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setNotificaciones(data)
          setCount(data.length)
        } else {
          setNotificaciones([])
          setCount(0)
        }
      })
      .catch(err => {
        console.error('[v0] Error loading notifications:', err)
        setNotificaciones([])
        setCount(0)
      })
  }

  useEffect(() => {
    cargarNotificaciones()
  }, [])

  useRealtimeEvent('notificacion:nueva', () => {
    cargarNotificaciones()
  })

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" className="relative">
          <Bell className="h-5 w-5" />
          {count > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -right-1 -top-1 h-5 min-w-5 items-center justify-center rounded-full p-0 text-xs"
            >
              {count > 9 ? '9+' : count}
            </Badge>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Notificaciones</DialogTitle>
        </DialogHeader>
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {notificaciones.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No hay notificaciones nuevas.
            </p>
          )}
          {notificaciones.map((n) => (
            <div key={n.id} className="rounded border border-border p-3 text-sm">
              <p className="font-medium">{n.titulo}</p>
              <p className="text-xs text-muted-foreground mt-1">{n.mensaje}</p>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
