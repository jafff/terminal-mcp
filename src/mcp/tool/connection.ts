import type { Terminal } from '@terminal/client'
import type { FastMCP } from 'fastmcp'

export function registerConnectionTools(
  server: FastMCP,
  terminalClient: Terminal,
) {
  server.addTool({
    name: 'listConnections',
    description: 'List all of the connections for your Terminal account, including connection tokens',
    execute: async () => {
      const connections = await terminalClient.listAllConnections()
      return JSON.stringify(connections, null, 2)
    },
  })
}
