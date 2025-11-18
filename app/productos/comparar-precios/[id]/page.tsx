import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { ComparacionPrecios } from '@/lib/types'

interface PageProps {
  params: { id: string }
}

export default async function CompararPreciosPage({ params }: PageProps) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/productos/comparar-precios/${params.id}`,
    { cache: 'no-store' }
  )

  if (!res.ok) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Error al comparar precios</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No se encontraron datos de proveedores para este producto.
          </p>
        </CardContent>
      </Card>
    )
  }

  const data = (await res.json()) as ComparacionPrecios & {
    categoria: string | null
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <main className="flex-1 overflow-y-auto bg-muted/30 p-8">
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle>Comparar precios – {data.producto_nombre}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-2">Proveedor</th>
                    <th className="py-2">Costo</th>
                    <th className="py-2">Última compra</th>
                    <th className="py-2">Diferencia</th>
                  </tr>
                </thead>
                <tbody>
                  {data.proveedores.map((p) => (
                    <tr key={p.proveedor_id} className="border-b border-border">
                      <td className="py-2">{p.proveedor_nombre}</td>
                      <td className="py-2">
                        ${p.costo.toFixed(2)}
                        {p.es_mas_barato && (
                          <span className="ml-2 text-xs text-green-600">Más barato</span>
                        )}
                      </td>
                      <td className="py-2">
                        {p.ultima_compra
                          ? new Date(p.ultima_compra).toLocaleDateString('es-AR')
                          : '-'}
                      </td>
                      <td className="py-2">
                        {p.es_mas_barato ? '0%' : `${p.diferencia_porcentual}%`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}


