import type {
  Expandable,
  ExpandableRequest,
  Metadata,
  ModifiedFilterRequest,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { Vehicle } from '@terminal/model/vehicle'

/**
 * Expandable parameters for the list devices API endpoint
 * Devices only support vehicle expansion
 *
 * @see {@link https://docs.withterminal.com/api-reference/devices/list-devices.md}
 */
export type ExpandableDevice = ExpandableRequest<'vehicle'>

export interface ListDevicesParams {
  deleted?: boolean
}

/**
 * Request parameters for the list devices API endpoint
 * @see {@link https://docs.withterminal.com/api-reference/devices/list-devices.md}
 */
export type ListDevicesRequest = PaginatedRequest
  & ExpandableDevice
  & ListDevicesParams
  & ModifiedFilterRequest

/**
 * Response from the list devices API endpoint
 * @see {@link https://docs.withterminal.com/api-reference/devices/list-devices.md}
 */
export type ListDevicesResponse = PaginatedResponse<Device>

/**
 * Type of device installed in a vehicle
 * @see {@link https://docs.withterminal.com/api-reference/devices/list-devices.md}
 */
export type DeviceType = 'tracker' | 'camera'

/**
 * Device entity representing a tracking or camera device installed in a vehicle
 *
 * Devices are hardware components that collect and transmit data from vehicles.
 * They can be trackers (GPS/telematics devices) or cameras (dashcams, safety cameras).
 *
 * @see {@link https://docs.withterminal.com/api-reference/devices/list-devices.md}
 */
export interface Device {
  /**
   * Unique identifier for the device in Terminal
   * @format ulid
   * @example "dvc_61D9ZWFGHVJ858NBF2Q7DV9MNC"
   */
  id: string

  /**
   * The ID used to represent the device in the source system
   * @example "123456789"
   */
  sourceId: string

  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * The type of device (tracker or camera)
   */
  type: DeviceType

  /**
   * Internal metadata about the record including timestamps and visibility status
   */
  metadata: Metadata

  /**
   * The vehicle that this device is associated with
   * Can be expanded to include full vehicle details when using the expand parameter
   * @see {@link https://docs.withterminal.com/api-reference/devices/list-devices.md}
   */
  vehicle?: Expandable<Vehicle>

  /**
   * The description or model of the device
   * @example "CM31"
   */
  description?: string

  /**
   * The serial number of the device
   * @example "1234567890"
   */
  serialNumber?: string

  /**
   * The time the device was last connected
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  lastConnectedAt?: string

  /**
   * The date and time the record was created in the provider's system
   * @format date-time
   * @example "2023-11-07T05:31:56Z"
   */
  createdAt?: string

  /**
   * The date and time the record was last updated in the provider's system
   * @format date-time
   * @example "2023-11-07T05:31:56Z"
   */
  updatedAt?: string
}
