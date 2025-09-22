import type {
  ExpandableRequest,
  ModifiedFilterRequest,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'
import type { ProviderIdentity } from '@terminal/model/provider'
import type { Account } from './account'
import type { Company } from './company'
import type { ConnectionFilter } from './filter'
import type { ConnectionOptions } from './options'
import type { ConnectionStatus } from './status'
import type { SyncMode } from './sync'

/**
 * Expandable parameters for the list connections API endpoint
 *
 * Connections only support group expansion
 */
export type ExpandableConnection = ExpandableRequest<'groups'>

export interface ListConnectionsParams {
  hidden?: boolean
  deleted?: boolean
}

/**
 * Request parameters for the list connections API endpoint
 *
 * @see {@link https://docs.withterminal.com/api-reference/connections/list-connections}
 */
export type ListConnectionsRequest = PaginatedRequest
  & ExpandableConnection
  & ListConnectionsParams
  & ModifiedFilterRequest

/**
 * Response from the list connections API endpoint
 *
 * Lists all of the connections you have for your application. Connections
 * represent the authenticated access you have to your customer's TSP data.
 *
 * @see {@link https://docs.withterminal.com/api-reference/connections/list-connections}
 */
export type ListConnectionsResponse = PaginatedResponse<Connection>

/**
 * Connection entity representing authenticated access to customer TSP data
 *
 * The connection your application has with your customer's TSP. Contains
 * authentication details, provider information, sync configuration, and
 * filtering options.
 *
 * @see {@link https://docs.withterminal.com/api-reference/connections/list-connections}
 */
export interface Connection {
  /**
   * Unique identifier for the connection in Terminal
   * @format ulid
   * @example "conn_01GV12VR4DJP70GD1ZBK0SDWFH"
   */
  id: string

  /**
   * Company information for the connection
   * Optional name and DOT numbers that you will see in the Terminal UI
   */
  company: Company

  /**
   * Account information according to the provider
   * The name and DOT numbers of the account according to the provider
   */
  account: Account

  /**
   * Current status of the connection
   * @example "connected"
   */
  status: ConnectionStatus

  /**
   * Provider information for this connection
   */
  provider: ProviderIdentity

  /**
   * Synchronization mode for this connection
   * @example "automatic"
   */
  syncMode: SyncMode

  /**
   * Connection token used when interacting with this connection's data
   * @pattern ^con_tkn_\S+$
   * @example "con_tkn_22vUhkC6tgre4kwaYfUkCDA1rzn6eyb4"
   */
  token: string

  /**
   * Provider-specific options for this connection
   */
  options: ConnectionOptions

  /**
   * URL to send users to re-authenticate the connection
   * @format uri
   * @example "https://link.withterminal.com/connection/{CONNECTION_ID}?key={PUBLISHABLE_KEY}"
   */
  linkUrl: string

  /**
   * Timestamp when the connection was created
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  createdAt: string

  /**
   * Timestamp when the connection was last updated
   * @format date-time
   * @example "2021-01-06T03:24:53.000Z"
   */
  updatedAt: string

  /**
   * Optional ID from your system that can be used to reference connections
   * @example "1234"
   */
  externalId?: string

  /**
   * The ID used in the source system to represent the account this connection
   * has access to. This may be an organizationId or accountId. Note: not all
   * systems expose this information, in which case it may be undefined.
   * @example "123456789"
   */
  sourceId?: string

  /**
   * Optional list of tags from your system that can be used to reference connections
   * @example ["Tag Name"]
   */
  tags?: string[]

  /**
   * Filters applied to connection data
   */
  filter?: ConnectionFilter
}
