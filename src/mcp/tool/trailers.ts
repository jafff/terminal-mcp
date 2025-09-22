import type { Terminal } from '@terminal/client'
import type { FastMCP } from 'fastmcp'
import z from 'zod'

export function registerTrailersTools(
  server: FastMCP,
  terminalClient: Terminal,
) {
  server.addTool({
    name: 'listTrailers',
    description: 'List all of the trailers for a given connection',
    parameters: z.object({
      connectionToken: z.string(),
      cursor: z.string().optional(),
      modifiedAfter: z.iso.datetime().optional(),
      modifiedBefore: z.iso.datetime().optional(),
    }),
    execute: async (args) => {
      const trailers = await terminalClient.listTrailers(
        { token: args.connectionToken },
        {
          cursor: args.cursor,
          modifiedAfter: args.modifiedAfter,
          modifiedBefore: args.modifiedBefore,
        },
      )
      return JSON.stringify(trailers, null, 2)
    },
  })

  server.addTool({
    name: 'listLatestTrailerLocations',
    description: 'List all of the latest trailer locations for a given connection',
    parameters: z.object({
      connectionToken: z.string(),
      cursor: z.string().optional(),
    }),
    execute: async (args) => {
      const locations = await terminalClient.listLatestTrailerLocations(
        { token: args.connectionToken },
        {
          cursor: args.cursor,
          expand: 'trailer',
        },
      )
      return JSON.stringify(locations, null, 2)
    },
  })
}
