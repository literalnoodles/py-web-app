import { createContext, useContext } from 'react'

export const BridgeContext = createContext(null)

export function useBridge() {
  return useContext(BridgeContext)
}
