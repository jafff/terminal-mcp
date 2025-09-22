import type { ApiClient, TerminalConnection } from '@terminal/client'
import type {
  ListConnectionsRequest,
  ListConnectionsResponse,
} from '@terminal/model/connection'
import type {
  ListDevicesRequest,
  ListDevicesResponse,
} from '@terminal/model/device'
import type {
  GetDriverRequest,
  GetDriverResponse,
  ListDriversRequest,
  ListDriversResponse,
} from '@terminal/model/driver'
import type {
  ListHosAvailableTimeRequest,
  ListHosAvailableTimeResponse,
  ListHosDailyLogsRequest,
  ListHosDailyLogsResponse,
  ListHosLogsRequest,
  ListHosLogsResponse,
} from '@terminal/model/driver/hos'
import type {
  ListGroupsRequest,
  ListGroupsResponse,
} from '@terminal/model/group'
import type {
  GetIftaSummaryRequest,
  GetIftaSummaryResponse,
} from '@terminal/model/ifta'
import type { ListProvidersResponse } from '@terminal/model/provider'
import type {
  GetEventCameraMediaResponse,
  GetSafetyEventRequest,
  GetSafetyEventResponse,
  ListSafetyEventsRequest,
  ListSafetyEventsResponse,
} from '@terminal/model/safety'
import type {
  ListLatestTrailerLocationsRequest,
  ListLatestTrailerLocationsResponse,
  ListTrailersRequest,
  ListTrailersResponse,
} from '@terminal/model/trailer'
import type {
  ListHistoricalTripsRequest,
  ListHistoricalTripsResponse,
} from '@terminal/model/trip'
import type {
  GetVehicleRequest,
  GetVehicleResponse,
  GetVehicleUtilizationRequest,
  GetVehicleUtilizationResponse,
  ListHistoricalVehicleLocationsRequest,
  ListHistoricalVehicleLocationsResponse,
  ListHistoricalVehicleStatsRequest,
  ListHistoricalVehicleStatsResponse,
  ListLatestVehicleLocationsRequest,
  ListLatestVehicleLocationsResponse,
  ListVehiclesRequest,
  ListVehiclesResponse,
} from '@terminal/model/vehicle'
import { DefaultApiClient } from '@terminal/client'

const DEFAULT_TIMEOUT = 5000
const DEFAULT_USE_COMPRESSION = true
const ACCEPT_ENCODING_COMPRESSION = 'gzip, deflate, br'
const ACCEPT_ENCODING_NO_COMPRESSION = 'identity'
const CONNECTION_TOKEN_HEADER = 'Connection-Token'

const TERMINAL_BASE_URL_PROD = 'https://api.withterminal.com/tsp/v1/'
const TERMINAL_BASE_URL_SANDBOX = 'https://api.sandbox.withterminal.com/tsp/v1/'

export enum TerminalEnvironment {
  PRODUCTION = 'prod',
  SANDBOX = 'sandbox',
}

export interface TerminalOptions {
  apiToken: string
  environment?: TerminalEnvironment
  useCompression?: boolean
  baseUrlOverride?: string
  timeout?: number
}

export interface Terminal {
  getCurrentConnection: () => Promise<TerminalConnection>
  listAllConnections: (
    params?: ListConnectionsRequest
  ) => Promise<ListConnectionsResponse>

  listProviders: () => Promise<ListProvidersResponse>

  listDevices: (
    connection: TerminalConnection,
    params?: ListDevicesRequest
  ) => Promise<ListDevicesResponse>

  getDriver: (
    connection: TerminalConnection,
    driverId: string,
    params?: GetDriverRequest
  ) => Promise<GetDriverResponse>
  listDrivers: (
    connection: TerminalConnection,
    params?: ListDriversRequest
  ) => Promise<ListDriversResponse>

  listHosAvailableTime: (
    connection: TerminalConnection,
    params?: ListHosAvailableTimeRequest
  ) => Promise<ListHosAvailableTimeResponse>
  listHosDailyLogs: (
    connection: TerminalConnection,
    params?: ListHosDailyLogsRequest
  ) => Promise<ListHosDailyLogsResponse>
  listHosLogs: (
    connection: TerminalConnection,
    params?: ListHosLogsRequest
  ) => Promise<ListHosLogsResponse>

  listGroups: (
    connection: TerminalConnection,
    params?: ListGroupsRequest
  ) => Promise<ListGroupsResponse>

  getIftaSummary: (
    connection: TerminalConnection,
    params?: GetIftaSummaryRequest
  ) => Promise<GetIftaSummaryResponse>

  getEventCameraMedia: (
    connection: TerminalConnection,
    eventId: string,
  ) => Promise<GetEventCameraMediaResponse>
  listSafetyEvents: (
    connection: TerminalConnection,
    params?: ListSafetyEventsRequest
  ) => Promise<ListSafetyEventsResponse>
  getSafetyEvent: (
    connection: TerminalConnection,
    eventId: string,
    params?: GetSafetyEventRequest
  ) => Promise<GetSafetyEventResponse>

  listTrailers: (
    connection: TerminalConnection,
    params?: ListTrailersRequest
  ) => Promise<ListTrailersResponse>
  listLatestTrailerLocations: (
    connection: TerminalConnection,
    params?: ListLatestTrailerLocationsRequest
  ) => Promise<ListLatestTrailerLocationsResponse>

  listHistoricalTrips: (
    connection: TerminalConnection,
    params?: ListHistoricalTripsRequest
  ) => Promise<ListHistoricalTripsResponse>

  listVehicles: (
    connection: TerminalConnection,
    params?: ListVehiclesRequest
  ) => Promise<ListVehiclesResponse>
  getVehicle: (
    connection: TerminalConnection,
    vehicleId: string,
    params?: GetVehicleRequest
  ) => Promise<GetVehicleResponse>
  getVehicleUtilization: (
    connection: TerminalConnection,
    params?: GetVehicleUtilizationRequest
  ) => Promise<GetVehicleUtilizationResponse>
  listLatestVehicleLocations: (
    connection: TerminalConnection,
    params?: ListLatestVehicleLocationsRequest
  ) => Promise<ListLatestVehicleLocationsResponse>
  listHistoricalVehicleLocations: (
    connection: TerminalConnection,
    vehicleId: string,
    params?: ListHistoricalVehicleLocationsRequest
  ) => Promise<ListHistoricalVehicleLocationsResponse>
  listHistoricalVehicleStats: (
    connection: TerminalConnection,
    vehicleId: string,
    params?: ListHistoricalVehicleStatsRequest
  ) => Promise<ListHistoricalVehicleStatsResponse>
}

export class TerminalImpl implements Terminal {
  constructor(private readonly client: ApiClient) {
  }

  getCurrentConnection(): Promise<TerminalConnection> {
    return this.client.get('connections/current')
  }

  listAllConnections(
    params?: ListConnectionsRequest,
  ): Promise<ListConnectionsResponse> {
    return this.client.get<ListConnectionsRequest, ListConnectionsResponse>(
      'connections',
      params,
    )
  }

  listProviders(): Promise<ListProvidersResponse> {
    return this.client.get('providers')
  }

  listDevices(
    connection: TerminalConnection,
    params?: ListDevicesRequest,
  ): Promise<ListDevicesResponse> {
    return this.client.get<ListDevicesRequest, ListDevicesResponse>(
      'devices',
      params,
      this.headersForConnection(connection),
    )
  }

  getDriver(
    connection: TerminalConnection,
    driverId: string,
    params?: GetDriverRequest,
  ): Promise<GetDriverResponse> {
    return this.client.get<GetDriverRequest, GetDriverResponse>(
      `drivers/${driverId}`,
      params,
      this.headersForConnection(connection),
    )
  }

  listDrivers(
    connection: TerminalConnection,
    params?: ListDriversRequest,
  ): Promise<ListDriversResponse> {
    return this.client.get<ListDriversRequest, ListDriversResponse>(
      'drivers',
      params,
      this.headersForConnection(connection),
    )
  }

  listHosAvailableTime(
    connection: TerminalConnection,
    params?: ListHosAvailableTimeRequest,
  ): Promise<ListHosAvailableTimeResponse> {
    return this.client.get<ListHosAvailableTimeRequest, ListHosAvailableTimeResponse>(
      'hos/available-time',
      params,
      this.headersForConnection(connection),
    )
  }

  listHosDailyLogs(
    connection: TerminalConnection,
    params?: ListHosDailyLogsRequest,
  ): Promise<ListHosDailyLogsResponse> {
    return this.client.get<ListHosDailyLogsRequest, ListHosDailyLogsResponse>(
      'hos/daily-logs',
      params,
      this.headersForConnection(connection),
    )
  }

  listHosLogs(
    connection: TerminalConnection,
    params?: ListHosLogsRequest,
  ): Promise<ListHosLogsResponse> {
    return this.client.get<ListHosLogsRequest, ListHosLogsResponse>(
      'hos/logs',
      params,
      this.headersForConnection(connection),
    )
  }

  listGroups(
    connection: TerminalConnection,
    params?: ListGroupsRequest,
  ): Promise<ListGroupsResponse> {
    return this.client.get<ListGroupsRequest, ListGroupsResponse>(
      'groups',
      params,
      this.headersForConnection(connection),
    )
  }

  getIftaSummary(
    connection: TerminalConnection,
    params?: GetIftaSummaryRequest,
  ): Promise<GetIftaSummaryResponse> {
    return this.client.get<GetIftaSummaryRequest, GetIftaSummaryResponse>(
      'ifta/summary',
      params,
      this.headersForConnection(connection),
    )
  }

  getEventCameraMedia(
    connection: TerminalConnection,
    eventId: string,
  ): Promise<GetEventCameraMediaResponse> {
    return this.client.get(
      `safety/events/${eventId}/camera-media`,
      this.headersForConnection(connection),
    )
  }

  listSafetyEvents(
    connection: TerminalConnection,
    params?: ListSafetyEventsRequest,
  ): Promise<ListSafetyEventsResponse> {
    return this.client.get<ListSafetyEventsRequest, ListSafetyEventsResponse>(
      'safety/events',
      params,
      this.headersForConnection(connection),
    )
  }

  getSafetyEvent(
    connection: TerminalConnection,
    eventId: string,
    params?: GetSafetyEventRequest,
  ): Promise<GetSafetyEventResponse> {
    return this.client.get<GetSafetyEventRequest, GetSafetyEventResponse>(
      `safety/events/${eventId}`,
      params,
      this.headersForConnection(connection),
    )
  }

  listTrailers(
    connection: TerminalConnection,
    params?: ListTrailersRequest,
  ): Promise<ListTrailersResponse> {
    return this.client.get<ListTrailersRequest, ListTrailersResponse>(
      'trailers',
      params,
      this.headersForConnection(connection),
    )
  }

  listLatestTrailerLocations(
    connection: TerminalConnection,
    params?: ListLatestTrailerLocationsRequest,
  ): Promise<ListLatestTrailerLocationsResponse> {
    return this.client.get<ListLatestTrailerLocationsRequest, ListLatestTrailerLocationsResponse>(
      'trailers/locations',
      params,
      this.headersForConnection(connection),
    )
  }

  listHistoricalTrips(
    connection: TerminalConnection,
    params?: ListHistoricalTripsRequest,
  ): Promise<ListHistoricalTripsResponse> {
    return this.client.get<ListHistoricalTripsRequest, ListHistoricalTripsResponse>(
      'trips',
      params,
      this.headersForConnection(connection),
    )
  }

  getVehicle(
    connection: TerminalConnection,
    vehicleId: string,
    params?: GetVehicleRequest,
  ): Promise<GetVehicleResponse> {
    return this.client.get<GetVehicleRequest, GetVehicleResponse>(
      `vehicles/${vehicleId}`,
      params,
      this.headersForConnection(connection),
    )
  }

  getVehicleUtilization(
    connection: TerminalConnection,
    params?: GetVehicleUtilizationRequest,
  ): Promise<GetVehicleUtilizationResponse> {
    return this.client.get<GetVehicleUtilizationRequest, GetVehicleUtilizationResponse>(
      'vehicles/utilization',
      params,
      this.headersForConnection(connection),
    )
  }

  listHistoricalVehicleLocations(
    connection: TerminalConnection,
    vehicleId: string,
    params?: ListHistoricalVehicleLocationsRequest,
  ): Promise<ListHistoricalVehicleLocationsResponse> {
    return this.client.get<ListHistoricalVehicleLocationsRequest, ListHistoricalVehicleLocationsResponse>(
      `vehicles/${vehicleId}/locations`,
      params,
      this.headersForConnection(connection),
    )
  }

  listHistoricalVehicleStats(
    connection: TerminalConnection,
    vehicleId: string,
    params?: ListHistoricalVehicleStatsRequest,
  ): Promise<ListHistoricalVehicleStatsResponse> {
    return this.client.get<ListHistoricalVehicleStatsRequest, ListHistoricalVehicleStatsResponse>(
      `vehicles/${vehicleId}/stats/historical`,
      params,
      this.headersForConnection(connection),
    )
  }

  listLatestVehicleLocations(
    connection: TerminalConnection,
    params?: ListLatestVehicleLocationsRequest,
  ): Promise<ListLatestVehicleLocationsResponse> {
    return this.client.get<ListLatestVehicleLocationsRequest, ListLatestVehicleLocationsResponse>(
      'vehicles/locations',
      params,
      this.headersForConnection(connection),
    )
  }

  listVehicles(
    connection: TerminalConnection,
    params?: ListVehiclesRequest,
  ): Promise<ListVehiclesResponse> {
    return this.client.get<ListVehiclesRequest, ListVehiclesResponse>(
      'vehicles',
      params,
      this.headersForConnection(connection),
    )
  }

  private headersForConnection(
    connection: TerminalConnection,
  ): Record<string, string> {
    return {
      [CONNECTION_TOKEN_HEADER]: connection.token,
    }
  }
}

export function createTerminalClient(options: TerminalOptions): Terminal {
  if (options.useCompression === undefined) {
    options.useCompression = DEFAULT_USE_COMPRESSION
  }

  const baseUrl = options.baseUrlOverride
    ?? (options.environment === TerminalEnvironment.SANDBOX
      ? TERMINAL_BASE_URL_SANDBOX
      : TERMINAL_BASE_URL_PROD) // default environment is production

  return new TerminalImpl(new DefaultApiClient({
    baseUrl,
    timeout: options.timeout ?? DEFAULT_TIMEOUT,
    defaultHeaders: {
      'User-Agent': 'Terminal MCP Server v1.0.0',
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${options.apiToken}`,
      'Accept-Encoding': options.useCompression
        ? ACCEPT_ENCODING_COMPRESSION
        : ACCEPT_ENCODING_NO_COMPRESSION,
    },
  }))
}
