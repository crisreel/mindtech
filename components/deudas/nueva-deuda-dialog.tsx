'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function NuevaDeudaDialog() {
  const [enviando, setEnviando] = useState(false)
  const [proveedorId, setProveedorId] = useState('')
  const [monto, setMonto] = useState(0)
  const [fecha, setFecha] = useState('')
  const [descripcion, setDescripcion] = useState('')

  const handleCrear = async () => {
    if (!proveedorId || !monto || !fecha) return
    setEnviando(true)
    try {
      const res = await fetch('/api/proveedores/deudas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          proveedor_id: Number(proveedorId),
          monto,
          fecha,
          descripcion: descripcion || null,
        }),
      })
      if (!res.ok) {
        setEnviando(false)
        return
      }
      if (typeof window !== 'undefined') {
        window.location.reload()
      }
    } catch {
      setEnviando(false)
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nueva Deuda
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nueva Deuda con Proveedor</DialogTitle>
        </DialogHeader>
        <div className="space-y-3 py-2">
          <div className="space-y-2">
            <Label htmlFor="proveedor_id">ID Proveedor</Label>
            <Input
              id="proveedor_id"
              type="number"
              value={proveedorId}
              onChange={e => setProveedorId(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="monto_deuda">Monto</Label>
            <Input
              id="monto_deuda"
              type="number"
              value={monto}
              onChange={e => setMonto(Number(e.target.value) || 0)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fecha_deuda">Fecha</Label>
            <Input
              id="fecha_deuda"
              type="date"
              value={fecha}
              onChange={e => setFecha(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="descripcion_deuda">Descripción (opcional)</Label>
            <Input
              id="descripcion_deuda"
              value={descripcion}
              onChange={e => setDescripcion(e.target.value)}
            />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline">
            Cancelar
          </Button>
          <Button onClick={handleCrear} disabled={enviando || !proveedorId || !monto || !fecha}>
            Guardar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}


