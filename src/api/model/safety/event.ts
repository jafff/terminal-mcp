import type {
  Expandable,
  ExpandableRequest,
  Metadata,
  ModifiedFilterRequest,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { Driver } from '@terminal/model/driver'
import type { Extension } from '@terminal/model/ext'
import type { Coordinate } from '@terminal/model/geo'
import type { Vehicle } from '@terminal/model/vehicle'
import type { CameraMedia } from './camera'
import type { SafetyEventType } from './event-type'
import type { SafetyEventStats } from './stats'

export type ExpandableSafetyEvent = ExpandableRequest<
  | 'vehicle'
  | 'driver'
  | 'driver,vehicle'
  | 'vehicle,driver'
>

export type GetSafetyEventRequest = ExpandableSafetyEvent

export type GetSafetyEventResponse = SafetyEvent

export type ListSafetyEventsRequest = PaginatedRequest
  & ExpandableSafetyEvent
  & ModifiedFilterRequest
  & ListSafetyEventsParams

export interface ListSafetyEventsParams {
  startedAfter?: string
  startedBefore?: string
  driverIds?: string
  vehicleIds?: string
}

/**
 * Response from the list safety events API endpoint
 *
 * Lists safety events detected by the provider for the connected account.
 *
 * @see {@link https://docs.withterminal.com/api-reference/safety/list-safety-events.md}
 */
export type ListSafetyEventsResponse = PaginatedResponse<SafetyEvent>

/**
 * Safety Event entity representing a normalized safety incident
 *
 * A safety-related incident that occurred during a vehicle's operation as
 * detected by the telematics provider. Includes event type, timing, vehicle
 * and driver references, locations, stats, camera media availability, and
 * enriched extensions.
 *
 * @see {@link https://docs.withterminal.com/api-reference/safety/get-safety-event.md}
 * @see {@link https://docs.withterminal.com/api-reference/safety/list-safety-events.md}
 */
export interface SafetyEvent {
  /**
   * Unique identifier for the safety event in Terminal
   * @format ulid
   * @example "sft_evt_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  id: string

  /**
   * The ID used to represent the event in the source system
   * @example "123456789"
   */
  sourceId: string

  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * The normalized safety event type
   * @example "harsh_brake"
   */
  type: SafetyEventType

  /**
   * The original provider-specific event type
   * @example "HARD_CORE_BRAKING_MESSAGE"
   */
  sourceType?: string

  /**
   * The vehicle involved in the event. May be an ID or expanded object
   */
  vehicle: Expandable<Vehicle>

  /**
   * The driver operating the vehicle during the event. May be an ID or expanded object
   */
  driver?: Expandable<Driver>

  /**
   * The date and time the event started
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  startedAt: string

  /**
   * Starting coordinates of the event
   */
  startLocation?: Coordinate

  /**
   * The date and time the event ended
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  endedAt?: string

  /**
   * Ending coordinates of the event
   */
  endLocation?: Coordinate

  /**
   * Calculated statistics for the event (speed, g-forces, heading, etc.)
   */
  stats?: SafetyEventStats

  /**
   * Camera media availability for the event by camera angle
   *
   * Inspect this object to determine which cameras have media, then use the
   * camera media endpoint to retrieve signed URLs for download.
   *
   * @see {@link https://docs.withterminal.com/api-reference/safety/get-safety-event.md}
   * @see {@link https://docs.withterminal.com/api-reference/safety/get-event-camera-media.md}
   */
  cameraMedia?: CameraMedia

  /**
   * Includes data enriched via third-party vendors
   *
   * @see {@link https://docs.withterminal.com/terminal-platform/extensions}
   */
  extensions?: Extension

  /**
   * Internal metadata about the record including timestamps and visibility status
   */
  metadata: Metadata
}
