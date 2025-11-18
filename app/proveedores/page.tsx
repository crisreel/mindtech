import { Sidebar } from '@/components/sidebar'
import { ProveedoresList } from '@/components/proveedores/proveedores-list'
import { NuevoProveedorDialog } from '@/components/proveedores/nuevo-proveedor-dialog'

export default function ProveedoresPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto bg-muted/30">
        <div className="border-b border-border bg-background">
          <div className="flex items-center justify-between px-8 py-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Proveedores</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {'Gestiona tus proveedores, productos y deudas'}
              </p>
            </div>
            <NuevoProveedorDialog />
          </div>
        </div>
        
        <div className="p-8">
          <ProveedoresList />
        </div>
      </main>
    </div>
  )
}
