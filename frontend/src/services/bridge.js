// Bridge service: handles WebSocket connection and messaging.

export class Bridge {
    /**
     * @param {object} opts
     * @param {string} opts.url - WebSocket URL.
     */
    constructor({ url }) {
        this.url = url
        this.ws = null
        this.pendingRequests = new Map() // For tracking pending Python calls
    }

    connect() {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            return
        }

        this.ws = new WebSocket(this.url)
    }

    isOpen() {
        return this.ws && this.ws.readyState === WebSocket.OPEN
    }

    send(message) {
        if (!this.isOpen()) return
        this.ws.send(message)
    }

    handlePythonResponse(responseData) {
        const response = JSON.parse(responseData)
        if (this.pendingRequests.has(response.id)) {
            const { resolve, reject } = this.pendingRequests.get(response.id)
            this.pendingRequests.delete(response.id)
            if (response.error) {
                reject(new Error(response.error))
            } else {
                resolve(response.result)
            }
        }
    }

    callPython(func, params = {}) {
        return new Promise((resolve, reject) => {
            const requestId = Math.random().toString(36).slice(2, 9) // Generate a random ID
            this.pendingRequests.set(requestId, { resolve, reject })
            this.send(JSON.stringify({
                id: requestId,
                func,
                params,
            }))
        })
    }

    close() {
        if (!this.ws) return
        this.ws.close()
        this.ws = null
    }
}
