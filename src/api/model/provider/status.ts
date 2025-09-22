/**
 * Provider status enumeration
 *
 * The status of the provider indicating its availability and stability.
 */
export type ProviderStatus
  = | 'live' /** Provider is live and available for production use */
    | 'beta' /** Provider is in beta testing phase */
    | 'sandbox' /** Provider is available only in sandbox environment */
    | 'deprecated' /** Provider is deprecated and may be removed in future versions */
