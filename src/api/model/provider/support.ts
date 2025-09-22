import type { SafetyEventType } from '@terminal/model/safety'

/**
 * Support level enumeration
 *
 * Indicates the level of support for a particular resource or operation.
 */
export type SupportLevel
  = | 'supported' /** Terminal supports this resource */
    | 'not_supported_by_terminal' /** Terminal does not support this resource */
    | 'not_supported_by_provider' /** The provider does not support this resource */

/**
 * Operation support level configuration
 *
 * Defines which operations are supported for a particular model.
 */
export interface OperationSupportLevel {
  /**
   * Read operation support level
   */
  read: SupportLevel
}

/**
 * Base model support configuration
 *
 * Defines the supported operations for a model.
 */
export interface ModelSupport {
  /**
   * Supported operations for this model
   */
  supportedOperations: OperationSupportLevel
}

/**
 * Vehicle location specific parameters
 *
 * Additional parameters specific to vehicle location data.
 */
export interface VehicleLocationParams {
  /**
   * How frequently data is captured by the vehicle
   * @example "30 seconds"
   */
  sampleRate: string

  /**
   * How much history is available to backfill.
   * No history is available if undefined.
   * @example "1 year"
   */
  availableHistory: string
}

/**
 * Safety event specific parameters
 *
 * Additional parameters specific to safety event data.
 */
export interface SafetyEventParams {
  /**
   * The types of safety events that are supported by this provider
   * @example ["speeding", "harsh_brake", "harsh_acceleration", "harsh_turn", "crash"]
   */
  types: SafetyEventType[]
}

/**
 * Supported models configuration
 *
 * Defines which models and operations are supported by a provider.
 * This configuration determines what data can be accessed through
 * the provider's integration.
 */
export interface SupportedModels {
  /** Group model support */
  Group: GroupModelSupport
  /** Vehicle model support */
  Vehicle: VehicleModelSupport
  /** Driver model support */
  Driver: DriverModelSupport
  /** Latest vehicle location model support */
  LatestVehicleLocation: LatestVehicleLocationModelSupport
  /** Vehicle location model support */
  VehicleLocation: VehicleLocationModelSupport
  /** Vehicle stat log model support */
  VehicleStatLog: VehicleStatLogModelSupport
  /** Trailer model support */
  Trailer: TrailerModelSupport
  /** Latest trailer location model support */
  LatestTrailerLocation: LatestTrailerLocationModelSupport
  /** Trip model support */
  Trip: TripModelSupport
  /** Device model support */
  Device: DeviceModelSupport
  /** Hours of service log model support */
  HOSLog: HosLogModelSupport
  /** Hours of service daily log model support */
  HOSDailyLog: HosDailyLogModelSupport
  /** Hours of service available time model support */
  HOSAvailableTime: HosAvailableTimeModelSupport
  /** IFTA summary model support */
  IFTASummary: IftaSummaryModelSupport
  /** Safety event model support */
  SafetyEvent: SafetyEventModelSupport
  /** Camera media model support */
  CameraMedia: CameraMediaModelSupport
}

/** Group model support configuration */
export type GroupModelSupport = ModelSupport

/** Vehicle model support configuration */
export type VehicleModelSupport = ModelSupport

/** Driver model support configuration */
export type DriverModelSupport = ModelSupport

/** Latest vehicle location model support configuration */
export type LatestVehicleLocationModelSupport = ModelSupport

/** Vehicle location model support configuration with additional parameters */
export type VehicleLocationModelSupport = ModelSupport & VehicleLocationParams

/** Vehicle stat log model support configuration */
export type VehicleStatLogModelSupport = ModelSupport

/** Trailer model support configuration */
export type TrailerModelSupport = ModelSupport

/** Latest trailer location model support configuration */
export type LatestTrailerLocationModelSupport = ModelSupport

/** Trip model support configuration */
export type TripModelSupport = ModelSupport

/** Device model support configuration */
export type DeviceModelSupport = ModelSupport

/** Hours of service log model support configuration */
export type HosLogModelSupport = ModelSupport

/** Hours of service daily log model support configuration */
export type HosDailyLogModelSupport = ModelSupport

/** Hours of service available time model support configuration */
export type HosAvailableTimeModelSupport = ModelSupport

/** IFTA summary model support configuration */
export type IftaSummaryModelSupport = ModelSupport

/** Safety event model support configuration with event types */
export type SafetyEventModelSupport = ModelSupport & SafetyEventParams

/** Camera media model support configuration */
export type CameraMediaModelSupport = ModelSupport
