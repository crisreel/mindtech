'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { dia: 'Lun', ventas: 45000, ganancia: 12000 },
  { dia: 'Mar', ventas: 52000, ganancia: 15000 },
  { dia: 'Mié', ventas: 38000, ganancia: 10000 },
  { dia: 'Jue', ventas: 61000, ganancia: 18000 },
  { dia: 'Vie', ventas: 73000, ganancia: 22000 },
  { dia: 'Sáb', ventas: 89000, ganancia: 28000 },
  { dia: 'Dom', ventas: 42000, ganancia: 13000 },
]

export function VentasChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ventas de la Semana</CardTitle>
        <CardDescription>
          {'Comparación de ventas totales vs ganancia por día'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="dia" 
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis 
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="ventas" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="ganancia" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
