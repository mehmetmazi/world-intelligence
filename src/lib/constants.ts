export const LAYER_COLORS = {
  flights: [0, 255, 170] as [number, number, number],
  ships: [0, 204, 255] as [number, number, number],
  satellites: [255, 204, 51] as [number, number, number],
  earthquakes: [255, 102, 0] as [number, number, number],
  fires: [255, 68, 0] as [number, number, number],
  conflicts: [255, 51, 51] as [number, number, number],
  cables: [0, 136, 255] as [number, number, number],
  energy: [168, 85, 247] as [number, number, number],
  warsim: [255, 102, 68] as [number, number, number],
  pipelines: [255, 140, 0] as [number, number, number],
};

export const LAYER_HEX_COLORS: Record<string, string> = {
  flights: "#00ffaa",
  ships: "#00ccff",
  satellites: "#ffcc33",
  earthquakes: "#ff6600",
  fires: "#ff4400",
  conflicts: "#ff3333",
  cables: "#0088ff",
  energy: "#a855f7",
  warsim: "#ff6644",
  pipelines: "#ff8c00",
};

export const REFRESH_INTERVALS: Record<string, number> = {
  flights: 15000,
  ships: 30000,
  satellites: 0, // client-side propagation
  earthquakes: 60000,
  fires: 300000,
  conflicts: 0, // static sample
  cables: 0, // fetch once
  energy: 0, // static infrastructure data
  warsim: 0, // client-side simulation
  pipelines: 0, // static infrastructure data
};

export const DARK_BASEMAP_STYLE =
  "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

export interface BasemapOption {
  id: string;
  name: string;
  shortName: string;
  url: string;
}

export const BASEMAP_OPTIONS: BasemapOption[] = [
  {
    id: "dark",
    name: "DARK OPS",
    shortName: "DARK",
    url: "https://basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
  },
  {
    id: "satellite",
    name: "SATELLITE",
    shortName: "SAT",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  },
  {
    id: "terrain",
    name: "TERRAIN",
    shortName: "TOPO",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
  },
  {
    id: "light",
    name: "LIGHT",
    shortName: "LIGHT",
    url: "https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png",
  },
  {
    id: "voyager",
    name: "VOYAGER",
    shortName: "MAP",
    url: "https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}@2x.png",
  },
];

export const DEFAULT_BASEMAP_ID = "dark";

export const INITIAL_VIEW_STATE = {
  longitude: 30,
  latitude: 20,
  zoom: 1.0,
  minZoom: 0.3,
  maxZoom: 20,
};

export const FACTION_COLORS: Record<string, [number, number, number]> = {
  us: [0, 150, 255],
  israel: [0, 200, 255],
  iran: [255, 50, 50],
  hezbollah: [255, 140, 0],
  houthis: [200, 50, 200],
  iraq_militia: [255, 200, 0],
};

export const FACTION_HEX_COLORS: Record<string, string> = {
  us: "#0096ff",
  israel: "#00c8ff",
  iran: "#ff3232",
  hezbollah: "#ff8c00",
  houthis: "#c832c8",
  iraq_militia: "#ffc800",
};

export const WAR_SIM_PHASES: Record<number, string> = {
  0: "PRE-WAR POSTURE",
  1: "OPENING STRIKES",
  2: "IRANIAN RETALIATION",
  3: "PROXY ESCALATION",
  4: "NAVAL ENGAGEMENT",
  5: "SUSTAINED OPS",
};
