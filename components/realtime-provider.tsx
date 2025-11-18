'use client'

import { useRealtimeConnection } from '@/lib/realtime'

export function RealtimeProvider({ children }: { children: React.ReactNode }) {
  useRealtimeConnection()
  
  return <>{children}</>
}
