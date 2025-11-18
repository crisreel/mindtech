'use client'

import { useEffect, useRef, useCallback } from 'react'

// Cliente de eventos para actualizaciones en tiempo real
// Simula Socket.IO usando EventSource / Server-Sent Events
// En producción, reemplazar con socket.io-client

type EventCallback = (data: any) => void

interface RealtimeEvents {
  'venta:created': EventCallback
  'venta:updated': EventCallback
  'producto:stock_bajo': EventCallback
  'cuota:pago_registrado': EventCallback
  'cuota:vencida': EventCallback
  'notificacion:nueva': EventCallback
}

class RealtimeClient {
  private listeners: Map<string, Set<EventCallback>> = new Map()
  private eventSource: EventSource | null = null
  private reconnectTimeout: NodeJS.Timeout | null = null
  private reconnectDelay = 3000

  connect() {
    if (typeof window === 'undefined') return
    
    console.log('[v0] Connecting to realtime updates...')
    
    // Por ahora simulamos eventos para demostración
    // En producción, conectar con Socket.IO o Server-Sent Events
    this.startMockEvents()
  }

  disconnect() {
    if (this.eventSource) {
      this.eventSource.close()
      this.eventSource = null
    }
    
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout)
      this.reconnectTimeout = null
    }
    
    console.log('[v0] Disconnected from realtime updates')
  }

  on<K extends keyof RealtimeEvents>(event: K, callback: RealtimeEvents[K]) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set())
    }
    this.listeners.get(event)!.add(callback)
  }

  off<K extends keyof RealtimeEvents>(event: K, callback: RealtimeEvents[K]) {
    const callbacks = this.listeners.get(event)
    if (callbacks) {
      callbacks.delete(callback)
    }
  }

  emit(event: string, data: any) {
    const callbacks = this.listeners.get(event)
    if (callbacks) {
      callbacks.forEach(callback => callback(data))
    }
  }

  private startMockEvents() {
    // Simulación de eventos para desarrollo
    // En producción, estos eventos vendrían del servidor real
    
    // Simular evento cada 30 segundos
    const interval = setInterval(() => {
      // Evento de ejemplo: actualización de dashboard
      this.emit('notificacion:nueva', {
        tipo: 'general',
        titulo: 'Sistema actualizado',
        mensaje: 'Los datos se han actualizado correctamente'
      })
    }, 30000)

    // Limpiar al desconectar
    return () => clearInterval(interval)
  }
}

// Instancia global del cliente
let realtimeClient: RealtimeClient | null = null

export function getRealtimeClient(): RealtimeClient {
  if (!realtimeClient) {
    realtimeClient = new RealtimeClient()
  }
  return realtimeClient
}

// Hook personalizado para usar eventos en tiempo real
export function useRealtimeEvent<K extends keyof RealtimeEvents>(
  event: K,
  callback: RealtimeEvents[K]
) {
  const client = getRealtimeClient()
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  useEffect(() => {
    const handler = (data: any) => callbackRef.current(data)
    
    client.on(event, handler)
    
    return () => {
      client.off(event, handler)
    }
  }, [event, client])
}

// Hook para conectar/desconectar del cliente
export function useRealtimeConnection() {
  const client = getRealtimeClient()

  useEffect(() => {
    client.connect()
    
    return () => {
      client.disconnect()
    }
  }, [client])
}
