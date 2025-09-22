import type { Terminal } from '@terminal/client'
import type { FastMCP } from 'fastmcp'
import z from 'zod'

export function registerSafetyEventTools(
  server: FastMCP,
  terminalClient: Terminal,
) {
  server.addTool({
    name: 'listSafetyEvents',
    description: 'List all of the safety events for a given connection. This is a paginated endpoint, so you can pass in a cursor to get the next page.',
    parameters: z.object({
      connectionToken: z.string(),
      cursor: z.string().optional(),
      driverIds: z.array(z.string()).optional(),
      vehicleIds: z.array(z.string()).optional(),
    }),
    execute: async (args) => {
      const safetyEvents = await terminalClient.listSafetyEvents(
        { token: args.connectionToken },
        {
          cursor: args.cursor,
          driverIds: args.driverIds?.join(','),
          vehicleIds: args.vehicleIds?.join(','),
          expand: 'driver,vehicle',
        },
      )
      return JSON.stringify(safetyEvents, null, 2)
    },
  })

  server.addTool({
    name: 'getSafetyEvent',
    description: 'Get a safety event for a given connection',
    parameters: z.object({
      connectionToken: z.string(),
      eventId: z.string(),
    }),
    execute: async (args) => {
      const safetyEvent = await terminalClient.getSafetyEvent(
        { token: args.connectionToken },
        args.eventId,
        {
          expand: 'driver,vehicle',
        },
      )
      return JSON.stringify(safetyEvent, null, 2)
    },
  })

  server.addTool({
    name: 'getEventCameraMedia',
    description: 'Get the camera media for a given safety event',
    parameters: z.object({
      connectionToken: z.string(),
      eventId: z.string(),
    }),
    execute: async (args) => {
      const cameraMedia = await terminalClient.getEventCameraMedia(
        { token: args.connectionToken },
        args.eventId,
      )
      return JSON.stringify(cameraMedia, null, 2)
    },
  })
}
