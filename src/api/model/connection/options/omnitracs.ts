/**
 * Omnitracs provider-specific options
 *
 * Configuration options specific to Omnitracs provider connections.
 * These options control how historical data is ingested from the source system.
 */
export interface OmnitracsOptions {
  /**
   * By default our system will ingest Vehicle Locations and Stat Logs from the source system.
   * Omnitracs also supports history at a higher sample rate through a historical file process.
   * If you are using these historical files and want to avoid mixing the data sources, set this to false.
   * @default true
   */
  ingestHistoryFromSourceSystem?: boolean
}
