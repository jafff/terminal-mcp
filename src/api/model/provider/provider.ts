import type { UserGuideUrls } from './guide'
import type { ProviderStatus } from './status'
import type { SupportedModels } from './support'

/**
 * Response from the list providers API endpoint
 *
 * Note: the list providers endpoint is not paginated.
 *
 * @see {@link https://docs.withterminal.com/api-reference/providers/list-providers.md}
 */
export type ListProvidersResponse = Provider[]

export interface ProviderIdentity {
  /**
   * Human-readable name of the provider
   * @example "Geotab"
   */
  name: string

  /**
   * Unique code identifying the provider across Terminal's system
   * @example "geotab"
   */
  code: string
}

export interface ProviderDetail {
  /**
   * Current status of the provider
   * @example "live"
   */
  status: ProviderStatus

  /**
   * URL to the provider's logo image
   * @format uri
   * @example "https://cdn.withterminal.com/providers/geotab/logo.png"
   */
  logo: string

  /**
   * URL to the provider's icon image
   * @format uri
   * @example "https://cdn.withterminal.com/providers/geotab/icon.png"
   */
  icon: string

  /**
   * Supported models and operations for this provider
   */
  supportedModels: SupportedModels

  /**
   * The base provider code that this provider is built on.
   * Only visible to authenticated users. Used to identify providers
   * that share the same underlying technology platform.
   * @example "geotab"
   */
  baseCode?: string

  /**
   * Links to user guides in different languages
   */
  userGuides?: UserGuideUrls
}

/**
 * Provider entity representing a telematics provider supported by Terminal
 *
 * Contains core provider details including identification, status, branding,
 * and supported model capabilities.
 *
 * @see {@link https://docs.withterminal.com/api-reference/providers/list-providers}
 */
export type Provider = ProviderIdentity & ProviderDetail
