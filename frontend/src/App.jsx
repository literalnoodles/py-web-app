import { useState } from 'react'
import { useBridge } from './context/bridge-context'

function App() {
  const [funcName, setFuncName] = useState('ping')
  const [paramsText, setParamsText] = useState('{}')

  const { bridge, isConnected } = useBridge();

  const callFunction = async () => {
    if (!bridge?.isOpen()) return

    const trimmedName = funcName.trim()
    if (!trimmedName) return

    let params = {}
    if (paramsText.trim()) {
      try {
        params = JSON.parse(paramsText)
      } catch (err) {
        console.error('Invalid params JSON:', err)
        return
      }
    }

    try {
      const result = await bridge.callPython(trimmedName, params)
      console.log('Python result:', result)
    } catch (err) {
      console.error('Python error:', err)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      callFunction()
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-cyan-400">
          WebSocket Python Bridge
        </h1>

        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <div className="flex flex-col gap-3">
            <input
              type="text"
              value={funcName}
              onChange={(e) => setFuncName(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Function name (e.g. ping)"
              className="w-full bg-gray-700 rounded px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <textarea
              value={paramsText}
              onChange={(e) => setParamsText(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder='Params JSON (e.g. {"name":"Ada"})'
              rows={4}
              className="w-full bg-gray-700 rounded px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <button
              onClick={callFunction}
              disabled={!isConnected || !funcName.trim()}
              className="bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 px-6 py-2 rounded font-medium transition-colors"
            >
              Call Python
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
