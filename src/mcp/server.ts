import type { Terminal } from '@terminal/client'
import { FastMCP } from 'fastmcp'
import { registerTools } from './tool'

export class TerminalMcpServer {
  private readonly server: FastMCP

  constructor(private readonly terminalClient: Terminal) {
    this.server = new FastMCP({
      name: 'terminal-mcp',
      version: '1.0.0',
      instructions: `This MCP server is used to interact with the Terminal telematics API. 
      You can use the tools provided to fetch information about trucks, trailers, fleets, drivers, safety events and
      more. Many endpoints are paginated, if the call accepts a cursor as input and you received one in a previous response,
      you can pass it in to get the next page. Many calls are scoped to a specific connection/tenant and therefore require
      a connection token to be passed in. If a connection token hasn't been provided directly by the user or in a previous
      message in the context, you can use listConnections to get a list of all connections and their tokens.`,
    })

    registerTools(this.server, this.terminalClient)
  }

  async start() {
    this.server.start({ transportType: 'stdio' })
  }
}
