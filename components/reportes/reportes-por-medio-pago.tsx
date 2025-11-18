'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

const COLORS = ['hsl(var(--accent))', 'hsl(var(--primary))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))']

export function ReportesPorMedioPago() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/reportes/por-medio-pago')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const formatted = data.map((item: any) => ({
            name: getMedioPagoLabel(item.medio_pago),
            value: item.total_ventas,
            cantidad: item.cantidad_ventas
          }))
          setData(formatted)
        } else {
          setData([])
        }
        setLoading(false)
      })
      .catch(err => {
        console.error('[v0] Error loading report:', err)
        setLoading(false)
      })
  }, [])

  const getMedioPagoLabel = (medio: string) => {
    const labels: Record<string, string> = {
      'efectivo': 'Efectivo',
      'mercado_pago': 'Mercado Pago',
      'transferencia': 'Transferencia',
      'otro': 'Otro'
    }
    return labels[medio] || medio
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ventas por Medio de Pago</CardTitle>
        <CardDescription>
          {'Distribución de ventas según el método de pago'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex h-80 items-center justify-center">
            <div className="h-32 w-32 animate-pulse rounded-full bg-muted" />
          </div>
        ) : (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
