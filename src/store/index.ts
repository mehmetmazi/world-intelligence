import { create } from "zustand";
import type {
  LayerConfig,
  FlightEntity,
  ShipEntity,
  SatelliteEntity,
  EarthquakeEntity,
  FireEntity,
  ConflictEntity,
  EnergyEntity,
  WarSimEntity,
  WarSimPlayback,
  AnyEntity,
  DistancePoint,
} from "./types";
import { LAYER_HEX_COLORS, REFRESH_INTERVALS, DEFAULT_BASEMAP_ID } from "@/lib/constants";

function makeLayer(id: string, name: string): LayerConfig {
  return {
    id,
    name,
    visible: true,
    refreshInterval: REFRESH_INTERVALS[id] ?? 0,
    color: LAYER_HEX_COLORS[id] ?? "#ffffff",
    entityCount: 0,
    lastUpdated: null,
    loading: false,
    error: null,
  };
}

interface WorldIntelStore {
  layers: Record<string, LayerConfig>;
  toggleLayer: (id: string) => void;
  setLayerLoading: (id: string, loading: boolean) => void;
  setLayerError: (id: string, error: string | null) => void;

  flights: FlightEntity[];
  ships: ShipEntity[];
  satellites: SatelliteEntity[];
  earthquakes: EarthquakeEntity[];
  fires: FireEntity[];
  conflicts: ConflictEntity[];
  cables: GeoJSON.FeatureCollection | null;
  pipelines: GeoJSON.FeatureCollection | null;
  energy: EnergyEntity[];
  warSimEntities: WarSimEntity[];
  warSimPlayback: WarSimPlayback;

  setFlights: (data: FlightEntity[]) => void;
  setShips: (data: ShipEntity[]) => void;
  setSatellites: (data: SatelliteEntity[]) => void;
  setEarthquakes: (data: EarthquakeEntity[]) => void;
  setFires: (data: FireEntity[]) => void;
  setConflicts: (data: ConflictEntity[]) => void;
  setCables: (data: GeoJSON.FeatureCollection) => void;
  setPipelines: (data: GeoJSON.FeatureCollection) => void;
  setEnergy: (data: EnergyEntity[]) => void;
  setWarSimEntities: (data: WarSimEntity[]) => void;
  setWarSimPlayback: (playback: Partial<WarSimPlayback>) => void;

  selectedEntity: { layerId: string; data: AnyEntity } | null;
  setSelectedEntity: (
    entity: { layerId: string; data: AnyEntity } | null
  ) => void;

  cursorPosition: { lng: number; lat: number } | null;
  setCursorPosition: (pos: { lng: number; lat: number } | null) => void;

  basemapId: string;
  setBasemapId: (id: string) => void;

  shipFilter: "all" | "tankers";
  setShipFilter: (filter: "all" | "tankers") => void;

  distanceToolActive: boolean;
  setDistanceToolActive: (active: boolean) => void;
  distancePoints: DistancePoint[];
  addDistancePoint: (point: DistancePoint) => void;
  clearDistancePoints: () => void;
}

export const useStore = create<WorldIntelStore>((set) => ({
  layers: {
    flights: makeLayer("flights", "FLIGHTS"),
    ships: makeLayer("ships", "SHIPS"),
    satellites: makeLayer("satellites", "SATELLITES"),
    earthquakes: makeLayer("earthquakes", "EARTHQUAKES"),
    fires: makeLayer("fires", "FIRES"),
    conflicts: makeLayer("conflicts", "CONFLICTS"),
    cables: makeLayer("cables", "CABLES"),
    energy: makeLayer("energy", "ENERGY"),
    pipelines: makeLayer("pipelines", "PIPELINES"),
    warsim: { ...makeLayer("warsim", "WARSIM"), visible: false },
  },

  toggleLayer: (id) =>
    set((state) => ({
      layers: {
        ...state.layers,
        [id]: { ...state.layers[id], visible: !state.layers[id].visible },
      },
    })),

  setLayerLoading: (id, loading) =>
    set((state) => ({
      layers: {
        ...state.layers,
        [id]: { ...state.layers[id], loading },
      },
    })),

  setLayerError: (id, error) =>
    set((state) => ({
      layers: {
        ...state.layers,
        [id]: { ...state.layers[id], error },
      },
    })),

  flights: [],
  ships: [],
  satellites: [],
  earthquakes: [],
  fires: [],
  conflicts: [],
  cables: null,
  pipelines: null,
  energy: [],
  warSimEntities: [],
  warSimPlayback: {
    playing: false,
    speed: 500,
    currentTick: 0,
    maxTick: 60,
    phase: 0,
    phaseLabel: "PRE-WAR POSTURE",
  },

  setFlights: (data) =>
    set((state) => ({
      flights: data,
      layers: {
        ...state.layers,
        flights: {
          ...state.layers.flights,
          entityCount: data.length,
          lastUpdated: Date.now(),
          loading: false,
          error: null,
        },
      },
    })),

  setShips: (data) =>
    set((state) => ({
      ships: data,
      layers: {
        ...state.layers,
        ships: {
          ...state.layers.ships,
          entityCount: data.length,
          lastUpdated: Date.now(),
          loading: false,
          error: null,
        },
      },
    })),

  setSatellites: (data) =>
    set((state) => ({
      satellites: data,
      layers: {
        ...state.layers,
        satellites: {
          ...state.layers.satellites,
          entityCount: data.length,
          lastUpdated: Date.now(),
          loading: false,
          error: null,
        },
      },
    })),

  setEarthquakes: (data) =>
    set((state) => ({
      earthquakes: data,
      layers: {
        ...state.layers,
        earthquakes: {
          ...state.layers.earthquakes,
          entityCount: data.length,
          lastUpdated: Date.now(),
          loading: false,
          error: null,
        },
      },
    })),

  setFires: (data) =>
    set((state) => ({
      fires: data,
      layers: {
        ...state.layers,
        fires: {
          ...state.layers.fires,
          entityCount: data.length,
          lastUpdated: Date.now(),
          loading: false,
          error: null,
        },
      },
    })),

  setConflicts: (data) =>
    set((state) => ({
      conflicts: data,
      layers: {
        ...state.layers,
        conflicts: {
          ...state.layers.conflicts,
          entityCount: data.length,
          lastUpdated: Date.now(),
          loading: false,
          error: null,
        },
      },
    })),

  setCables: (data) =>
    set((state) => ({
      cables: data,
      layers: {
        ...state.layers,
        cables: {
          ...state.layers.cables,
          entityCount: data.features?.length ?? 0,
          lastUpdated: Date.now(),
          loading: false,
          error: null,
        },
      },
    })),

  setPipelines: (data) =>
    set((state) => ({
      pipelines: data,
      layers: {
        ...state.layers,
        pipelines: {
          ...state.layers.pipelines,
          entityCount: data.features?.length ?? 0,
          lastUpdated: Date.now(),
          loading: false,
          error: null,
        },
      },
    })),

  setEnergy: (data) =>
    set((state) => ({
      energy: data,
      layers: {
        ...state.layers,
        energy: {
          ...state.layers.energy,
          entityCount: data.length,
          lastUpdated: Date.now(),
          loading: false,
          error: null,
        },
      },
    })),

  setWarSimEntities: (data) =>
    set((state) => ({
      warSimEntities: data,
      layers: {
        ...state.layers,
        warsim: {
          ...state.layers.warsim,
          entityCount: data.length,
          lastUpdated: Date.now(),
          loading: false,
          error: null,
        },
      },
    })),

  setWarSimPlayback: (playback) =>
    set((state) => ({
      warSimPlayback: { ...state.warSimPlayback, ...playback },
    })),

  selectedEntity: null,
  setSelectedEntity: (entity) => set({ selectedEntity: entity }),

  cursorPosition: null,
  setCursorPosition: (pos) => set({ cursorPosition: pos }),

  basemapId: DEFAULT_BASEMAP_ID,
  setBasemapId: (id) => set({ basemapId: id }),

  shipFilter: "all",
  setShipFilter: (filter) => set({ shipFilter: filter }),

  distanceToolActive: false,
  setDistanceToolActive: (active) => set({ distanceToolActive: active }),
  distancePoints: [],
  addDistancePoint: (point) =>
    set((state) => {
      if (state.distancePoints.length >= 2) {
        return { distancePoints: [point] };
      }
      return { distancePoints: [...state.distancePoints, point] };
    }),
  clearDistancePoints: () => set({ distancePoints: [] }),
}));
