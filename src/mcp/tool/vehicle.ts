import type { Terminal } from '@terminal/client'
import type { FastMCP } from 'fastmcp'
import { z } from 'zod'

export function registerVehicleTools(
  server: FastMCP,
  terminalClient: Terminal,
) {
  server.addTool({
    name: 'listVehicles',
    description: 'List all of the vehicles for a given connection. This is a paginated endpoint, so you can pass in a cursor to get the next page.',
    parameters: z.object({
      connectionToken: z.string(),
      cursor: z.string().optional(),
    }),
    execute: async (args) => {
      const vehicles = await terminalClient.listVehicles(
        { token: args.connectionToken },
        {
          cursor: args.cursor,
        },
      )
      return JSON.stringify(vehicles, null, 2)
    },
  })

  server.addTool({
    name: 'listLatestVehicleLocations',
    description: 'Get a vehicle for a given connection',
    parameters: z.object({
      connectionToken: z.string(),
      vehicleIds: z.array(z.string()).optional(),
      driverIds: z.array(z.string()).optional(),
      cursor: z.string().optional(),
    }),
    execute: async (args) => {
      const locations = await terminalClient.listLatestVehicleLocations(
        { token: args.connectionToken },
        {
          expand: 'driver,vehicle',
          vehicleIds: args.vehicleIds?.join(','),
          driverIds: args.driverIds?.join(','),
          cursor: args.cursor,
        },
      )
      return JSON.stringify(locations, null, 2)
    },
  })
}
