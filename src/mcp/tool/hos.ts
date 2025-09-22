import type { Terminal } from '@terminal/client'
import type { FastMCP } from 'fastmcp'
import z from 'zod'

export function registerHosTools(
  server: FastMCP,
  terminalClient: Terminal,
) {
  server.addTool({
    name: 'listHosAvailableTime',
    description: 'List all of the HOS logs for a given connection',
    parameters: z.object({
      connectionToken: z.string(),
      cursor: z.string().optional(),
      driverIds: z.array(z.string()).optional(),
    }),
    execute: async (args) => {
      const hosAvailableTime = await terminalClient.listHosAvailableTime(
        { token: args.connectionToken },
        {
          cursor: args.cursor,
          expand: 'driver',
          driverIds: args.driverIds?.join(','),
        },
      )
      return JSON.stringify(hosAvailableTime, null, 2)
    },
  })

  server.addTool({
    name: 'listHosDailyLogs',
    description: 'List all of the HOS daily logs for a given connection',
    parameters: z.object({
      connectionToken: z.string(),
      cursor: z.string().optional(),
      driverIds: z.array(z.string()).optional(),
      startDate: z.iso.date().optional(),
      endDate: z.iso.date().optional(),
    }),
    execute: async (args) => {
      const hosDailyLogs = await terminalClient.listHosDailyLogs(
        { token: args.connectionToken },
        {
          cursor: args.cursor,
          expand: 'driver',
          driverIds: args.driverIds?.join(','),
          startDate: args.startDate,
          endDate: args.endDate,
        },
      )
      return JSON.stringify(hosDailyLogs, null, 2)
    },
  })

  server.addTool({
    name: 'listHosLogs',
    description: 'List all of the HOS logs for a given connection',
    parameters: z.object({
      connectionToken: z.string(),
      cursor: z.string().optional(),
      driverIds: z.array(z.string()).optional(),
      startedAfter: z.iso.datetime().optional(),
      startedBefore: z.iso.datetime().optional(),
      endedAfter: z.iso.datetime().optional(),
      endedBefore: z.iso.datetime().optional(),
    }),
    execute: async (args) => {
      const hosLogs = await terminalClient.listHosLogs(
        { token: args.connectionToken },
        {
          cursor: args.cursor,
          expand: 'driver,vehicle',
          startedAfter: args.startedAfter,
          startedBefore: args.startedBefore,
          endedAfter: args.endedAfter,
          endedBefore: args.endedBefore,
          driverIds: args.driverIds?.join(','),
        },
      )
      return JSON.stringify(hosLogs, null, 2)
    },
  })
}
