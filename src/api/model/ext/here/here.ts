export interface HereLinkAttributes {
  countryCode: string
  vehicleTypes: string
  isUrban: string
  transportVerified: string
  functionalClass: string
  controlledAccess: string
  limitedAccessRoad: string
  travelDirection: string
  isBoatFerry: string
  isRailFerry: string
  isMultiDigitized: string
  isDivided: string
  isDividerLegal: string
  isFrontage: string
  isPaved: string
  isRamp: string
  isPrivate: string
  hasPoiAccess: string
  intersectionCategory: string
  speedCategory: string
  laneCategory: string
  coverageIndicator: string
  lowMobility: string
  hasPublicAccess: string
  routeTypes: string
}

export interface HereWeather {
  latitude: number
  longitude: number
  temperature: number
  dewPoint: number
  humidity: number
  pressure: number
  windSpeed: number
  windDirection: number
  locationId: string
  precipitationType: string
  intensityOfPrecipitation: number
  visibility: number
}

export interface HereData {
  speedLimit: number
  speedLimitSource: string
  truckSpeedLimit: number
  roadName: string
  linkAttributes: HereLinkAttributes
  weather: HereWeather
}
