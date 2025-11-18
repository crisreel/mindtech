'use client'

import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Plus, Trash2 } from 'lucide-react'
import type { CreateVentaDTO, Producto } from '@/lib/types'

export function NuevaVentaDialog() {
  const [open, setOpen] = useState(false)
  const [productos, setProductos] = useState<any[]>([
    { producto_id: '', cantidad: 1, costo_unitario: 0, precio_unitario: 0 }
  ])
  const [fecha, setFecha] = useState('')
  const [clienteId, setClienteId] = useState<string>('none')
  const [canal, setCanal] = useState<string>('')
  const [medioPago, setMedioPago] = useState<string>('')
  const [esEnCuotas, setEsEnCuotas] = useState(false)
  const [notas, setNotas] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [catalogoProductos, setCatalogoProductos] = useState<Producto[]>([])

  useEffect(() => {
    fetch('/api/productos')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setCatalogoProductos(data)
        } else {
          setCatalogoProductos([])
        }
      })
      .catch(() => {
        setCatalogoProductos([])
      })
  }, [])

  const agregarProducto = () => {
    setProductos([...productos, { producto_id: '', cantidad: 1, costo_unitario: 0, precio_unitario: 0 }])
  }

  const eliminarProducto = (index: number) => {
    setProductos(productos.filter((_, i) => i !== index))
  }

  const calcularTotal = () => {
    return productos.reduce((sum, p) => sum + (p.cantidad * p.precio_unitario), 0)
  }

  const calcularCosto = () => {
    return productos.reduce((sum, p) => sum + (p.cantidad * p.costo_unitario), 0)
  }

  const calcularGanancia = () => {
    return calcularTotal() - calcularCosto()
  }

  const calcularMargen = () => {
    const total = calcularTotal()
    const ganancia = calcularGanancia()
    if (total <= 0) return 0
    return (ganancia / total) * 100
  }

  const handleChangeProducto = (index: number, field: 'producto_id' | 'cantidad' | 'costo_unitario' | 'precio_unitario', value: string) => {
    const updated = [...productos]
    if (field === 'cantidad') {
      updated[index][field] = Number(value) || 0
    } else if (field === 'costo_unitario' || field === 'precio_unitario') {
      updated[index][field] = Number(value) || 0
    } else {
      updated[index][field] = value

      const prod = catalogoProductos.find(p => String(p.id) === value)
      if (prod) {
        updated[index].costo_unitario = prod.costo_base ?? 0
        updated[index].precio_unitario = prod.precio_venta ?? 0
      }
    }
    setProductos(updated)
  }

  const handleRegistrarVenta = async () => {
    if (!fecha || !canal || !medioPago || productos.length === 0) {
      return
    }

    setEnviando(true)
    try {
      const body: CreateVentaDTO = {
        fecha: new Date(fecha),
        canal: canal as any,
        medio_pago: medioPago as any,
        es_en_cuotas: esEnCuotas,
        notas: notas || undefined,
        cliente_id: clienteId !== 'none' ? Number(clienteId) : undefined,
        productos: productos
          .filter(p => p.producto_id && p.cantidad > 0)
          .map(p => ({
            producto_id: Number(p.producto_id),
            cantidad: p.cantidad,
            costo_unitario: p.costo_unitario,
            precio_unitario: p.precio_unitario,
          })),
      }

      const res = await fetch('/api/ventas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        console.error('Error al crear venta', await res.json())
        setEnviando(false)
        return
      }

      setOpen(false)
      setFecha('')
      setClienteId('none')
      setCanal('')
      setMedioPago('')
      setEsEnCuotas(false)
      setNotas('')
      setProductos([{ producto_id: '', cantidad: 1, costo_unitario: 0, precio_unitario: 0 }])
      setEnviando(false)
    } catch (error) {
      console.error(error)
      setEnviando(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nueva Venta
        </Button>
      </DialogTrigger>
      
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Registrar Nueva Venta</DialogTitle>
          <DialogDescription>
            {'Completa los detalles de la venta y los productos vendidos'}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Información General */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Información General</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fecha">Fecha y Hora</Label>
                <Input
                  id="fecha"
                  type="datetime-local"
                  value={fecha}
                  onChange={e => setFecha(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="cliente">Cliente (opcional)</Label>
                <Select value={clienteId} onValueChange={setClienteId}>
                  <SelectTrigger id="cliente">
                    <SelectValue placeholder="Seleccionar cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Sin cliente</SelectItem>
                    <SelectItem value="1">Roberto Fernández</SelectItem>
                    <SelectItem value="2">Laura Sánchez</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="canal">Canal de Venta</Label>
                <Select value={canal} onValueChange={setCanal}>
                  <SelectTrigger id="canal">
                    <SelectValue placeholder="Seleccionar canal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="local">Local</SelectItem>
                    <SelectItem value="mercado_libre">Mercado Libre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="medio_pago">Medio de Pago</Label>
                <Select value={medioPago} onValueChange={setMedioPago}>
                  <SelectTrigger id="medio_pago">
                    <SelectValue placeholder="Seleccionar medio" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="efectivo">Efectivo</SelectItem>
                    <SelectItem value="mercado_pago">Mercado Pago</SelectItem>
                    <SelectItem value="transferencia">Transferencia</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          {/* Productos */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Productos</h3>
              <Button type="button" variant="outline" size="sm" onClick={agregarProducto}>
                <Plus className="mr-2 h-4 w-4" />
                Agregar Producto
              </Button>
            </div>
            
            <div className="space-y-3">
              {productos.map((producto, index) => (
                <div key={index} className="flex gap-3 rounded-lg border border-border p-4">
                  <div className="flex-1 space-y-3">
                    <Select
                      value={producto.producto_id}
                      onValueChange={value => handleChangeProducto(index, 'producto_id', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar producto" />
                      </SelectTrigger>
                      <SelectContent>
                        {catalogoProductos.map(p => (
                          <SelectItem key={p.id} value={String(p.id)}>
                            {p.nombre}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-2">
                        <Label className="text-xs">Cantidad</Label>
                        <Input
                          type="number"
                          min="1"
                          value={producto.cantidad}
                          onChange={e => handleChangeProducto(index, 'cantidad', e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-xs">Costo Unit.</Label>
                        <p className="text-sm text-muted-foreground">
                          ${Number(producto.costo_unitario || 0).toFixed(2)}
                        </p>
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-xs">Precio Unit.</Label>
                        <p className="text-sm text-muted-foreground">
                          ${Number(producto.precio_unitario || 0).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => eliminarProducto(index)}
                    disabled={productos.length === 1}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
          
          {/* Resumen */}
          <div className="rounded-lg border border-border bg-muted/30 p-4">
            <h3 className="mb-3 text-sm font-semibold">Resumen</h3>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Costo:</span>
                <span className="font-medium">
                  ${calcularCosto().toFixed(2)}
                </span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Venta:</span>
                <span className="font-medium">
                  ${calcularTotal().toFixed(2)}
                </span>
              </div>
              
              <div className="flex justify-between border-t border-border pt-2">
                <span className="font-semibold">Ganancia:</span>
                <span className="font-semibold text-accent">
                  ${calcularGanancia().toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Margen:</span>
                <span>{calcularMargen().toFixed(1)}%</span>
              </div>
            </div>
          </div>
          
          {/* Opciones Adicionales */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Checkbox
                id="cuotas"
                checked={esEnCuotas}
                onCheckedChange={value => setEsEnCuotas(Boolean(value))}
              />
              <Label htmlFor="cuotas" className="text-sm font-normal">
                {'Venta en cuotas'}
              </Label>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notas">Notas (opcional)</Label>
              <Input
                id="notas"
                placeholder="Agregar notas sobre esta venta..."
                value={notas}
                onChange={e => setNotas(e.target.value)}
              />
            </div>
          </div>
        </div>
        
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancelar
          </Button>
          <Button onClick={handleRegistrarVenta} disabled={enviando}>
            Registrar Venta
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
