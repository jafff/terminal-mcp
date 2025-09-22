/* eslint-disable node/prefer-global/process */
import { createTerminalClient, TerminalEnvironment } from '@terminal/client'
import { TerminalMcpServer } from '@/mcp/server'
import 'dotenv/config'

(async () => {
  try {
    const environment = (process.env.TERMINAL_ENVIRONMENT as TerminalEnvironment) || TerminalEnvironment.SANDBOX

    const terminal = createTerminalClient({
      apiToken: process.env.TERMINAL_API_TOKEN,
      environment,
    })

    const server = new TerminalMcpServer(terminal)
    await server.start()
  }
  catch (error) {
    console.error(error)
    process.exit(1)
  }
})()
