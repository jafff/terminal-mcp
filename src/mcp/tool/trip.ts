import type { Terminal } from '@terminal/client'
import type { FastMCP } from 'fastmcp'
import z from 'zod'

export function registerTripTools(
  server: FastMCP,
  terminalClient: Terminal,
) {
  server.addTool({
    name: 'listHistoricalTrips',
    description: 'List all of the historical trips for a given connection. This is a paginated endpoint, so you can pass in a cursor to get the next page.',
    parameters: z.object({
      connectionToken: z.string(),
      cursor: z.string().optional(),

      driverIds: z.array(z.string()).optional(),
      vehicleIds: z.array(z.string()).optional(),
      startedAfter: z.iso.datetime().optional(),
      startedBefore: z.iso.datetime().optional(),
      endedAfter: z.iso.datetime().optional(),
      endedBefore: z.iso.datetime().optional(),
    }),
    execute: async (args) => {
      const trips = await terminalClient.listHistoricalTrips(
        { token: args.connectionToken },
        {
          cursor: args.cursor,
          startedAfter: args.startedAfter,
          startedBefore: args.startedBefore,
          endedAfter: args.endedAfter,
          endedBefore: args.endedBefore,
          driverIds: args.driverIds?.join(','),
          vehicleIds: args.vehicleIds?.join(','),
          expand: 'driver,vehicle',
        },
      )
      return JSON.stringify(trips, null, 2)
    },
  })
}
