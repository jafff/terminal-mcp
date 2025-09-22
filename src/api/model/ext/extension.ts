import type { HereData } from './here'
import type { DeepPartial } from '@/deep-partial'

export interface Extension {
  here?: DeepPartial<HereData>
}
