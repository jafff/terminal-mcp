/**
 * Response from the get event camera media API endpoint
 *
 * Returns a signed URL to the event video for the specific camera and the
 * provider's source ID. URLs may be time-limited.
 *
 * @see {@link https://docs.withterminal.com/api-reference/safety/get-event-camera-media.md}
 */
export type GetEventCameraMediaResponse = CameraMediaDetail

/**
 * Camera media availability for a specific camera angle on a safety event
 *
 * Indicates whether video media exists for a given camera on the event, and
 * provides the provider's camera media identifier when available. Use this
 * object from the list safety events response to decide whether to fetch
 * downloadable URLs via the camera media endpoint.
 *
 * @see {@link https://docs.withterminal.com/api-reference/safety/list-safety-events.md}
 */
export interface CameraMediaItem {
  /**
   * Whether media is available for this camera on the event
   * @example true
   */
  available: boolean

  /**
   * Provider-specific media identifier for this camera
   * @example "12345"
   */
  sourceId?: string
}

/**
 * Resolved camera media with a downloadable URL
 *
 * Returned by the "Get Event Camera Media" endpoint. Contains a signed URL
 * to the event video for the specific camera and the provider's source ID.
 * URLs may be time-limited.
 *
 * @see {@link https://docs.withterminal.com/api-reference/safety/get-event-camera-media.md}
 */
export interface CameraMediaItemUrl {
  /**
   * Direct URL to download or stream the event video for this camera
   * @example "https://example.cdn/abc123/event-front-facing.mp4"
   */
  videoUrl: string

  /**
   * Provider-specific media identifier for this camera
   * @example "12345"
   */
  sourceId?: string
}

/**
 * Camera media availability summary on a safety event
 *
 * This shape appears on safety events returned by the list endpoint and
 * indicates which camera angles have media and their provider identifiers.
 * Use this to determine which cameras to request URLs for via the camera
 * media endpoint.
 *
 * @see {@link https://docs.withterminal.com/api-reference/safety/list-safety-events.md}
 */
export interface CameraMedia {
  /** Availability for the vehicle's front-facing camera */
  frontFacing?: CameraMediaItem
  /** Availability for the vehicle's rear-facing camera */
  rearFacing?: CameraMediaItem
}

/**
 * Detailed camera media URLs for a safety event
 *
 * Returned by the camera media endpoint and includes signed URLs for each
 * available camera. Only cameras with available media will be populated.
 *
 * @see {@link https://docs.withterminal.com/api-reference/safety/get-event-camera-media.md}
 */
export interface CameraMediaDetail {
  /** Download details for the vehicle's front-facing camera */
  frontFacing?: CameraMediaItemUrl
  /** Download details for the vehicle's rear-facing camera */
  rearFacing?: CameraMediaItemUrl
}
