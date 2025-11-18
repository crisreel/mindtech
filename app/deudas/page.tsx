import { Sidebar } from '@/components/sidebar'
import { DeudasProveedoresList } from '@/components/deudas/deudas-proveedores-list'
import { DeudasStats } from '@/components/deudas/deudas-stats'
import { NuevaDeudaDialog } from '@/components/deudas/nueva-deuda-dialog'

export default function DeudasPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto bg-muted/30">
        <div className="border-b border-border bg-background">
          <div className="flex items-center justify-between px-8 py-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Deudas con Proveedores</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {'Gestiona los movimientos y saldos con tus proveedores'}
              </p>
            </div>
            <NuevaDeudaDialog />
          </div>
        </div>
        
        <div className="p-8">
          <DeudasStats />
          
          <div className="mt-6">
            <DeudasProveedoresList />
          </div>
        </div>
      </main>
    </div>
  )
}
