'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { Producto } from '@/lib/types'

interface Props {
  producto: Producto
}

export function EditarProductoDialog({ producto }: Props) {
  const [open, setOpen] = useState(false)
  const [nombre, setNombre] = useState(producto.nombre)
  const [categoria, setCategoria] = useState(producto.categoria || '')
  const [descripcion, setDescripcion] = useState(producto.descripcion || '')
  const [costoBase, setCostoBase] = useState(producto.costo_base ?? 0)
  const [precioVenta, setPrecioVenta] = useState(producto.precio_venta ?? 0)
  const [stockActual, setStockActual] = useState(producto.stock_actual)
  const [stockMinimo, setStockMinimo] = useState(producto.stock_minimo)
  const [enviando, setEnviando] = useState(false)

  const handleGuardar = async () => {
    if (!nombre) return
    setEnviando(true)
    try {
      const res = await fetch(`/api/productos/${producto.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre,
          categoria: categoria || null,
          descripcion: descripcion || null,
          estado: producto.estado,
          costo_base: costoBase,
          precio_venta: precioVenta,
          stock_actual: stockActual,
          stock_minimo: stockMinimo,
        }),
      })

      if (!res.ok) {
        setEnviando(false)
        return
      }

      setOpen(false)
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
        <Button variant="outline" size="sm">
          Editar
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar Producto</DialogTitle>
          <DialogDescription>
            {'Actualiza los datos del producto'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor={`nombre_${producto.id}`}>Nombre</Label>
            <Input
              id={`nombre_${producto.id}`}
              value={nombre}
              onChange={e => setNombre(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`categoria_${producto.id}`}>Categoría</Label>
            <Input
              id={`categoria_${producto.id}`}
              value={categoria}
              onChange={e => setCategoria(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`descripcion_${producto.id}`}>Descripción</Label>
            <Input
              id={`descripcion_${producto.id}`}
              value={descripcion}
              onChange={e => setDescripcion(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label htmlFor={`costo_${producto.id}`}>Costo base</Label>
              <Input
                id={`costo_${producto.id}`}
                type="number"
                value={costoBase}
                onChange={e => setCostoBase(Number(e.target.value) || 0)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`precio_${producto.id}`}>Precio venta</Label>
              <Input
                id={`precio_${producto.id}`}
                type="number"
                value={precioVenta}
                onChange={e => setPrecioVenta(Number(e.target.value) || 0)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`stock_${producto.id}`}>Stock actual</Label>
              <Input
                id={`stock_${producto.id}`}
                type="number"
                value={stockActual}
                onChange={e => setStockActual(Number(e.target.value) || 0)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor={`stock_min_${producto.id}`}>Stock mínimo</Label>
            <Input
              id={`stock_min_${producto.id}`}
              type="number"
              value={stockMinimo}
              onChange={e => setStockMinimo(Number(e.target.value) || 0)}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancelar
          </Button>
          <Button onClick={handleGuardar} disabled={enviando || !nombre}>
            Guardar cambios
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}


