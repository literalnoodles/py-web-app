import { useEffect, useMemo, useState } from 'react'
import { Bridge } from '../services/bridge'
import { BridgeContext } from '../context/bridge-context'

/**
 * Provides a shared Bridge instance and connection state.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children
 */
export function BridgeProvider({ children }) {
  // In development, Vite proxy handles the connection
  // In production, connect directly to the same origin
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
  const host = window.location.host
  const websocketUrl = `${protocol}//${host}/ws`
  const [isConnected, setIsConnected] = useState(false)

  const bridge = useMemo(() => new Bridge({
    url: websocketUrl,
  }), [websocketUrl])

  useEffect(() => {
    bridge.connect()

    if (!bridge.ws) {
      return
    }

    bridge.ws.onopen = () => {
      setIsConnected(true)
    }

    bridge.ws.onmessage = (event) => {
      bridge.handlePythonResponse(event.data)
    }

    bridge.ws.onclose = () => {
      setIsConnected(false)
    }

    bridge.ws.onerror = () => {
      setIsConnected(false)
    }

    return () => {
      bridge.close()
    }
  }, [bridge])

  const value = useMemo(() => ({
    bridge,
    isConnected,
  }), [bridge, isConnected])

  return (
    <BridgeContext.Provider value={value}>
      {children}
    </BridgeContext.Provider>
  )
}
