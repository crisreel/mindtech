'use client'

import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search } from 'lucide-react'

export function ProductosFilters() {
  return (
    <div className="flex gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input 
          placeholder="Buscar productos..." 
          className="pl-9"
        />
      </div>
      
      <Select defaultValue="all">
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Categoría" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas las categorías</SelectItem>
          <SelectItem value="perifericos">Periféricos</SelectItem>
          <SelectItem value="audio">Audio</SelectItem>
          <SelectItem value="accesorios">Accesorios</SelectItem>
          <SelectItem value="almacenamiento">Almacenamiento</SelectItem>
          <SelectItem value="componentes">Componentes</SelectItem>
          <SelectItem value="cables">Cables</SelectItem>
        </SelectContent>
      </Select>
      
      <Select defaultValue="all">
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Estado" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos</SelectItem>
          <SelectItem value="activo">Activos</SelectItem>
          <SelectItem value="inactivo">Inactivos</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
