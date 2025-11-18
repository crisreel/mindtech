import { Sidebar } from '@/components/sidebar'
import { ProductosList } from '@/components/productos/productos-list'
import { ProductosFilters } from '@/components/productos/productos-filters'
import { NuevoProductoDialog } from '@/components/productos/nuevo-producto-dialog'

export default function ProductosPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto bg-muted/30">
        <div className="border-b border-border bg-background">
          <div className="flex items-center justify-between px-8 py-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Productos</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {'Gestiona tu catálogo de productos y stock'}
              </p>
            </div>
            <NuevoProductoDialog />
          </div>
        </div>
        
        <div className="p-8">
          <ProductosFilters />
          <div className="mt-6">
            <ProductosList />
          </div>
        </div>
      </main>
    </div>
  )
}
