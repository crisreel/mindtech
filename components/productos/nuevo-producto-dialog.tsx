'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus } from 'lucide-react'

export function NuevoProductoDialog() {
  const [open, setOpen] = useState(false)
  const [nombre, setNombre] = useState('')
  const [categoria, setCategoria] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [costoBase, setCostoBase] = useState(0)
  const [precioVenta, setPrecioVenta] = useState(0)
  const [stockActual, setStockActual] = useState(0)
  const [stockMinimo, setStockMinimo] = useState(0)
  const [enviando, setEnviando] = useState(false)

  const handleCrear = async () => {
    if (!nombre) return

    setEnviando(true)
    try {
      const res = await fetch('/api/productos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre,
          categoria: categoria || null,
          descripcion: descripcion || null,
          estado: 'activo',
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
      setNombre('')
      setCategoria('')
      setDescripcion('')
      setCostoBase(0)
      setPrecioVenta(0)
      setStockActual(0)
      setStockMinimo(0)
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
          Nuevo Producto
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nuevo Producto</DialogTitle>
          <DialogDescription>
            {'Completa los datos del producto'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="nombre_producto">Nombre</Label>
            <Input
              id="nombre_producto"
              value={nombre}
              onChange={e => setNombre(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="categoria_producto">Categoría</Label>
            <Input
              id="categoria_producto"
              value={categoria}
              onChange={e => setCategoria(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="descripcion_producto">Descripción</Label>
            <Input
              id="descripcion_producto"
              value={descripcion}
              onChange={e => setDescripcion(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label htmlFor="costo_base">Costo base</Label>
              <Input
                id="costo_base"
                type="number"
                value={costoBase}
                onChange={e => setCostoBase(Number(e.target.value) || 0)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="precio_venta">Precio de venta</Label>
              <Input
                id="precio_venta"
                type="number"
                value={precioVenta}
                onChange={e => setPrecioVenta(Number(e.target.value) || 0)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stock_actual">Stock actual</Label>
              <Input
                id="stock_actual"
                type="number"
                value={stockActual}
                onChange={e => setStockActual(Number(e.target.value) || 0)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="stock_minimo">Stock mínimo</Label>
            <Input
              id="stock_minimo"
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
          <Button onClick={handleCrear} disabled={enviando || !nombre}>
            Guardar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}


