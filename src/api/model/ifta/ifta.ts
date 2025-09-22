import type {
  Expandable,
  ExpandableRequest,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { StateCode } from '@terminal/model/geo'
import type { Vehicle } from '@terminal/model/vehicle'

export type GroupBy
  = | 'jurisdiction'
    | 'vehicle'
    | 'vehicle,jurisdiction'
    | 'vehicle,jurisdiction,month'

export type GetIftaSummaryRequest = PaginatedRequest
  & ExpandableRequest<'vehicle'>
  & GetIftaSummaryParams

export interface GetIftaSummaryParams {
  startMonth: string
  endMonth: string
  groupBy?: GroupBy
}

/**
 * Response from the IFTA summary API endpoint
 *
 * Gets all vehicle IFTA reports for the requested time span.
 *
 * @see {@link https://docs.withterminal.com/api-reference/ifta/get-iftasummary.md}
 */
export type GetIftaSummaryResponse = PaginatedResponse<IftaSummary>

/**
 * IFTA Summary entity representing a report of IFTA data for a specific vehicle
 *
 * A report of IFTA data for a specific vehicle. Currently only incremented by full months.
 * Computes the total distance traversed within a specified month range, with the results
 * grouped by either jurisdiction, vehicle, or both.
 *
 * @see {@link https://docs.withterminal.com/api-reference/ifta/get-iftasummary.md}
 */
export interface IftaSummary {
  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * Total distance traversed in kilometers
   * @example 100
   */
  distance: number

  /**
   * The vehicle this IFTA summary is for
   * Can be expanded to include full vehicle details when using the expand parameter
   * @example "vcl_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  vehicle?: Expandable<Vehicle>

  /**
   * The jurisdiction (state/province) where the distance was traveled
   * @example "TN"
   */
  jurisdiction?: StateCode

  /**
   * The month this summary covers in ISO 8601 format (YYYY-MM)
   * @pattern ^(\d{4})-(0[1-9]|1[0-2])$
   * @example "2021-01"
   */
  month?: string
}
