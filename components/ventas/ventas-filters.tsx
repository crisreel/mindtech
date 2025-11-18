'use client'

import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar } from 'lucide-react'

export function VentasFilters() {
  return (
    <div className="flex flex-wrap gap-4">
      <div className="flex gap-2">
        <Input 
          type="date"
          placeholder="Desde" 
          className="w-48"
        />
        <Input 
          type="date"
          placeholder="Hasta" 
          className="w-48"
        />
      </div>
      
      <Select defaultValue="all">
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Canal" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos los canales</SelectItem>
          <SelectItem value="local">Local</SelectItem>
          <SelectItem value="mercado_libre">Mercado Libre</SelectItem>
        </SelectContent>
      </Select>
      
      <Select defaultValue="all">
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Medio de Pago" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos</SelectItem>
          <SelectItem value="efectivo">Efectivo</SelectItem>
          <SelectItem value="mercado_pago">Mercado Pago</SelectItem>
          <SelectItem value="transferencia">Transferencia</SelectItem>
          <SelectItem value="otro">Otro</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
