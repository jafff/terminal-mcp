import type { Terminal } from '@terminal/client'
import type { FastMCP } from 'fastmcp'
import { registerConnectionTools } from './connection'
import { registerDriverTools } from './driver'
import { registerHosTools } from './hos'
import { registerIftaTools } from './ifta'
import { registerSafetyEventTools } from './safety'
import { registerTrailersTools } from './trailers'
import { registerTripTools } from './trip'
import { registerVehicleTools } from './vehicle'

export function registerTools(server: FastMCP, terminalClient: Terminal) {
  registerConnectionTools(server, terminalClient)
  registerDriverTools(server, terminalClient)
  registerHosTools(server, terminalClient)
  registerIftaTools(server, terminalClient)
  registerSafetyEventTools(server, terminalClient)
  registerTrailersTools(server, terminalClient)
  registerTripTools(server, terminalClient)
  registerVehicleTools(server, terminalClient)
}
