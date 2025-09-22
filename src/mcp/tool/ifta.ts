import type { Terminal } from '@terminal/client'
import type { FastMCP } from 'fastmcp'
import z from 'zod'

const refineMonthTest = (val: string) => /^\d{4}-\d{2}$/.test(val)

export function registerIftaTools(
  server: FastMCP,
  terminalClient: Terminal,
) {
  server.addTool({
    name: 'getIftaSummary',
    description: 'Get all vehicle IFTA reports for the requested time span. IFTA is the International Fuel Tax Agreement.',
    parameters: z.object({
      connectionToken: z.string(),
      startMonth: z.string().refine(
        refineMonthTest,
        {
          message: 'Invalid month format. Expected YYYY-MM',
        },
      ),
      endMonth: z.string().refine(
        refineMonthTest,
        {
          message: 'Invalid month format. Expected YYYY-MM',
        },
      ),
      groupBy: z.enum([
        'jurisdiction',
        'vehicle',
        'vehicle,jurisdiction',
        'vehicle,jurisdiction,month',
      ])
        .optional(),
    }),
    execute: async (args) => {
      const iftaSummary = await terminalClient.getIftaSummary(
        { token: args.connectionToken },
        {
          expand: 'vehicle',
          startMonth: args.startMonth,
          endMonth: args.endMonth,
          groupBy: args.groupBy,
        },
      )

      return JSON.stringify(iftaSummary, null, 2)
    },
  })
}
