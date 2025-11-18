import { Sidebar } from '@/components/sidebar'
import { CuotasList } from '@/components/cuotas/cuotas-list'
import { CuotasFilters } from '@/components/cuotas/cuotas-filters'
import { CuotasStats } from '@/components/cuotas/cuotas-stats'

export default function CuotasPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto bg-muted/30">
        <div className="border-b border-border bg-background">
          <div className="px-8 py-6">
            <h1 className="text-3xl font-bold tracking-tight">Cuotas de Clientes</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {'Gestiona los planes de pago y cuotas pendientes'}
            </p>
          </div>
        </div>
        
        <div className="p-8">
          <CuotasStats />
          
          <div className="mt-6">
            <CuotasFilters />
          </div>
          
          <div className="mt-6">
            <CuotasList />
          </div>
        </div>
      </main>
    </div>
  )
}
