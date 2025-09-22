import type {
  Expandable,
  ExpandableRequest,
  Metadata,
  ModifiedFilterRequest,
  PaginatedRequest,
  PaginatedResponse,
} from '@terminal/model'

export type ExpandableGroup = ExpandableRequest<'parent'>

export type ListGroupsRequest = PaginatedRequest
  & ExpandableGroup
  & ListGroupsParams
  & ModifiedFilterRequest

export interface ListGroupsParams {
  deleted?: boolean
}

/**
 * Response from the list groups API endpoint
 *
 * @see {@link https://docs.withterminal.com/api-reference/groups/list-groups.md}
 */
export type ListGroupsResponse = PaginatedResponse<Group>

/**
 * Group entity representing a collection of assets
 *
 * A group represents a collection of assets (vehicles, trailers, drivers) defined by the provider.
 * Groups can be hierarchical with parent-child relationships and are used for organizing
 * and managing fleet resources.
 *
 * @see {@link https://docs.withterminal.com/api-reference/groups/list-groups.md}
 */
export interface Group {
  /**
   * Unique identifier for the group in Terminal
   * @format ulid
   * @example "group_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  id: string

  /**
   * The ID used to represent the group in the source system
   * @example "12345"
   */
  sourceId: string

  /**
   * Provider code identifying the source system
   * @example "geotab"
   */
  provider: string

  /**
   * Internal metadata about the record including timestamps and visibility status
   */
  metadata: Metadata

  /**
   * The name of the group
   * @example "California Division"
   */
  name?: string

  /**
   * Description of the group's purpose or contents
   * @example "Resources part of the California division"
   */
  description?: string

  /**
   * Optional parent group for hierarchical organization
   * Can be expanded to include full group details when using the expand parameter
   * @example "group_01D8ZQFGHVJ858NBF2Q7DV9MNC"
   */
  parent?: Expandable<Group>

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
