import type { ExpandableRequest } from '@terminal/model'

export type ExpandableHosLog = ExpandableRequest<
  | 'driver'
  | 'vehicle'
  | 'codrivers'
  | 'driver,vehicle'
  | 'driver,codrivers'
  | 'vehicle,driver'
  | 'vehicle,codrivers'
  | 'codrivers,driver'
  | 'codrivers,vehicle'
  | 'driver,vehicle,codrivers'
  | 'driver,codrivers,vehicle'
  | 'vehicle,driver,codrivers'
  | 'vehicle,codrivers,driver'
  | 'codrivers,driver,vehicle'
  | 'codrivers,vehicle,driver'
>
