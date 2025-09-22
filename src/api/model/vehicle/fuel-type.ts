/**
 * Vehicle fuel type
 *
 * Enumerated fuel types supported by the Vehicles API.
 *
 * @see {@link https://docs.withterminal.com/api-reference/vehicles/list-vehicles.md}
 */
export type FuelType
  = | 'gasoline'
    | 'diesel'
    | 'propane'
    | 'electric'
    | 'hybrid_gasoline'
    | 'hybrid_diesel'
