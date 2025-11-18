import { Sidebar } from '@/components/sidebar'
import { DashboardStats } from '@/components/dashboard/dashboard-stats'
import { VentasChart } from '@/components/dashboard/ventas-chart'
import { StockAlerts } from '@/components/dashboard/stock-alerts'
import { CuotasProximas } from '@/components/dashboard/cuotas-proximas'
import { ProductosPopulares } from '@/components/dashboard/productos-populares'

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto bg-muted/30">
        <div className="border-b border-border bg-background">
          <div className="px-8 py-6">
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {'Resumen general de tu negocio en tiempo real'}
            </p>
          </div>
        </div>
        
        <div className="p-8">
          <DashboardStats />
          
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <VentasChart />
            <ProductosPopulares />
          </div>
          
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <StockAlerts />
            <CuotasProximas />
          </div>
        </div>
      </main>
    </div>
  )
}
