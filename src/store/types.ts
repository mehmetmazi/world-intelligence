export interface LayerConfig {
  id: string;
  name: string;
  visible: boolean;
  refreshInterval: number;
  color: string;
  entityCount: number;
  lastUpdated: number | null;
  loading: boolean;
  error: string | null;
}

export interface FlightEntity {
  icao24: string;
  callsign: string | null;
  originCountry: string;
  longitude: number;
  latitude: number;
  altitude: number;
  velocity: number;
  heading: number;
  verticalRate: number;
  onGround: boolean;
  squawk: string | null;
}

export interface ShipEntity {
  mmsi: string;
  name: string;
  longitude: number;
  latitude: number;
  course: number;
  speed: number;
  shipType: string;
  destination: string | null;
  flag: string;
}

export interface SatelliteEntity {
  noradId: number;
  name: string;
  longitude: number;
  latitude: number;
  altitude: number;
  velocity: number;
}

export interface EarthquakeEntity {
  id: string;
  magnitude: number;
  depth: number;
  longitude: number;
  latitude: number;
  place: string;
  time: number;
  tsunami: boolean;
}

export interface FireEntity {
  latitude: number;
  longitude: number;
  brightness: number;
  confidence: string;
  acqDate: string;
  acqTime: string;
  satellite: string;
}

export interface ConflictEntity {
  id: string;
  eventType: string;
  eventDate: string;
  country: string;
  location: string;
  latitude: number;
  longitude: number;
  fatalities: number;
  notes: string;
}

export interface EnergyEntity {
  id: string;
  name: string;
  type: "refinery" | "oil_field" | "platform";
  latitude: number;
  longitude: number;
  operator: string;
  capacity: string;
  country: string;
  region: string;
}

export interface PipelineEntity {
  name: string;
  type: "oil" | "gas" | "mixed";
  status: "active" | "planned" | "suspended";
  capacity: string;
  length: string;
  countries: string;
}

export interface DistancePoint {
  lng: number;
  lat: number;
}

// War Simulation types
export type WarFaction = "us" | "israel" | "iran" | "hezbollah" | "houthis" | "iraq_militia";
export type WarEntityType = "base" | "naval" | "airstrike" | "missile" | "troops";
export type WarEntityStatus = "active" | "destroyed" | "moving" | "striking";

export interface WarSimEntity {
  id: string;
  type: WarEntityType;
  faction: WarFaction;
  name: string;
  latitude: number;
  longitude: number;
  status: WarEntityStatus;
  phase: number;
  spawnTick: number;
  destroyTick?: number;
  targetLatitude?: number;
  targetLongitude?: number;
  speed?: number;
  heading?: number;
  originLatitude?: number;
  originLongitude?: number;
  size?: number;
  notes: string;
}

export interface WarSimPlayback {
  playing: boolean;
  speed: number;
  currentTick: number;
  maxTick: number;
  phase: number;
  phaseLabel: string;
}

export type AnyEntity =
  | FlightEntity
  | ShipEntity
  | SatelliteEntity
  | EarthquakeEntity
  | FireEntity
  | ConflictEntity
  | EnergyEntity
  | WarSimEntity
  | PipelineEntity;
