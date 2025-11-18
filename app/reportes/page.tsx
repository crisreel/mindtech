import { Sidebar } from '@/components/sidebar'
import { ReportesPorMedioPago } from '@/components/reportes/reportes-por-medio-pago'
import { ReportesPorCanal } from '@/components/reportes/reportes-por-canal'
import { ReportesGananciaPeriodo } from '@/components/reportes/reportes-ganancia-periodo'

export default function ReportesPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto bg-muted/30">
        <div className="border-b border-border bg-background">
          <div className="px-8 py-6">
            <h1 className="text-3xl font-bold tracking-tight">Reportes</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {'Análisis detallado de tu negocio'}
            </p>
          </div>
        </div>
        
        <div className="p-8">
          <ReportesGananciaPeriodo />
          
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <ReportesPorMedioPago />
            <ReportesPorCanal />
          </div>
        </div>
      </main>
    </div>
  )
}
