import type { Terminal } from '@terminal/client'
import type { FastMCP } from 'fastmcp'
import z from 'zod'

export function registerDriverTools(
  server: FastMCP,
  terminalClient: Terminal,
) {
  server.addTool({
    name: 'listDrivers',
    description: 'List all of the drivers for a given connection',
    parameters: z.object({
      connectionToken: z.string(),
      cursor: z.string().optional(),
    }),
    execute: async (args) => {
      const drivers = await terminalClient.listDrivers(
        { token: args.connectionToken },
        {
          cursor: args.cursor,
          expand: 'groups',
        },
      )
      return JSON.stringify(drivers, null, 2)
    },
  })

  server.addTool({
    name: 'getDriver',
    description: 'Get a driver for a given connection',
    parameters: z.object({
      connectionToken: z.string(),
      driverId: z.string(),
    }),
    execute: async (args) => {
      const driver = await terminalClient.getDriver(
        { token: args.connectionToken },
        args.driverId,
      )
      return JSON.stringify(driver, null, 2)
    },
  })
}
