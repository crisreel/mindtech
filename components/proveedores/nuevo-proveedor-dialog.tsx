'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus } from 'lucide-react'

export function NuevoProveedorDialog() {
  const [open, setOpen] = useState(false)
  const [nombre, setNombre] = useState('')
  const [contacto, setContacto] = useState('')
  const [telefono, setTelefono] = useState('')
  const [email, setEmail] = useState('')
  const [notas, setNotas] = useState('')
  const [enviando, setEnviando] = useState(false)

  const handleCrear = async () => {
    if (!nombre) return

    setEnviando(true)
    try {
      const res = await fetch('/api/proveedores', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre,
          contacto: contacto || null,
          telefono: telefono || null,
          email: email || null,
          notas: notas || null,
        }),
      })

      if (!res.ok) {
        setEnviando(false)
        return
      }

      setOpen(false)
      setNombre('')
      setContacto('')
      setTelefono('')
      setEmail('')
      setNotas('')
      setEnviando(false)
      if (typeof window !== 'undefined') {
        window.location.reload()
      }
    } catch (e) {
      setEnviando(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Proveedor
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nuevo Proveedor</DialogTitle>
          <DialogDescription>
            {'Completa los datos del proveedor'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="nombre_proveedor">Nombre</Label>
            <Input
              id="nombre_proveedor"
              value={nombre}
              onChange={e => setNombre(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contacto_proveedor">Contacto</Label>
            <Input
              id="contacto_proveedor"
              value={contacto}
              onChange={e => setContacto(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="telefono_proveedor">Teléfono</Label>
              <Input
                id="telefono_proveedor"
                value={telefono}
                onChange={e => setTelefono(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email_proveedor">Email</Label>
              <Input
                id="email_proveedor"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="notas_proveedor">Notas</Label>
            <Input
              id="notas_proveedor"
              value={notas}
              onChange={e => setNotas(e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancelar
          </Button>
          <Button onClick={handleCrear} disabled={enviando || !nombre}>
            Guardar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}


