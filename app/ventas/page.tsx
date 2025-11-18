import { Sidebar } from '@/components/sidebar'
import { VentasList } from '@/components/ventas/ventas-list'
import { VentasFilters } from '@/components/ventas/ventas-filters'
import { NuevaVentaDialog } from '@/components/ventas/nueva-venta-dialog'

export default function VentasPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto bg-muted/30">
        <div className="border-b border-border bg-background">
          <div className="flex items-center justify-between px-8 py-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Ventas</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {'Registra y gestiona todas tus ventas'}
              </p>
            </div>
            <NuevaVentaDialog />
          </div>
        </div>
        
        <div className="p-8">
          <VentasFilters />
          <div className="mt-6">
            <VentasList />
          </div>
        </div>
      </main>
    </div>
  )
}
