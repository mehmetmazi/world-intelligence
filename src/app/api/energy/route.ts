import { NextResponse } from "next/server";

// Major global oil refineries and oil fields – curated dataset
// Sources: EIA, OPEC, public industry data
const ENERGY_FACILITIES = [
  // ═══════════════════════════════════════════════════════
  // REFINERIES — Major global processing facilities
  // ═══════════════════════════════════════════════════════

  // Asia
  { id: "ref-001", name: "Jamnagar Refinery", type: "refinery", latitude: 22.3511, longitude: 69.0714, operator: "Reliance Industries", capacity: "1.24M bpd", country: "India", region: "Asia" },
  { id: "ref-002", name: "SK Ulsan Complex", type: "refinery", latitude: 35.5384, longitude: 129.3114, operator: "SK Energy", capacity: "840K bpd", country: "South Korea", region: "Asia" },
  { id: "ref-003", name: "GS Caltex Yeosu", type: "refinery", latitude: 34.7356, longitude: 127.7453, operator: "GS Caltex", capacity: "800K bpd", country: "South Korea", region: "Asia" },
  { id: "ref-004", name: "Jurong Island Complex", type: "refinery", latitude: 1.2655, longitude: 103.6990, operator: "ExxonMobil / Shell", capacity: "1.5M bpd", country: "Singapore", region: "Asia" },
  { id: "ref-005", name: "Zhenhai Refinery", type: "refinery", latitude: 29.9534, longitude: 121.7240, operator: "Sinopec", capacity: "460K bpd", country: "China", region: "Asia" },
  { id: "ref-006", name: "Mailiao Refinery", type: "refinery", latitude: 23.7709, longitude: 120.2016, operator: "Formosa Petrochemical", capacity: "540K bpd", country: "Taiwan", region: "Asia" },
  { id: "ref-007", name: "Negishi Refinery", type: "refinery", latitude: 35.3816, longitude: 139.6500, operator: "ENEOS", capacity: "270K bpd", country: "Japan", region: "Asia" },

  // Middle East
  { id: "ref-010", name: "Ras Tanura Refinery", type: "refinery", latitude: 26.6405, longitude: 50.1538, operator: "Saudi Aramco", capacity: "550K bpd", country: "Saudi Arabia", region: "Middle East" },
  { id: "ref-011", name: "Ruwais Refinery", type: "refinery", latitude: 24.1102, longitude: 52.7306, operator: "ADNOC", capacity: "817K bpd", country: "UAE", region: "Middle East" },
  { id: "ref-012", name: "Abadan Refinery", type: "refinery", latitude: 30.3358, longitude: 48.2853, operator: "NIOC", capacity: "400K bpd", country: "Iran", region: "Middle East" },
  { id: "ref-013", name: "Mina Al-Ahmadi", type: "refinery", latitude: 29.0615, longitude: 48.1498, operator: "KNPC", capacity: "466K bpd", country: "Kuwait", region: "Middle East" },
  { id: "ref-014", name: "JAZAN Refinery", type: "refinery", latitude: 16.9260, longitude: 42.5755, operator: "Saudi Aramco", capacity: "400K bpd", country: "Saudi Arabia", region: "Middle East" },

  // North America
  { id: "ref-020", name: "Port Arthur Refinery", type: "refinery", latitude: 29.8633, longitude: -93.9362, operator: "Motiva (Saudi Aramco)", capacity: "636K bpd", country: "USA", region: "North America" },
  { id: "ref-021", name: "Galveston Bay Refinery", type: "refinery", latitude: 29.3830, longitude: -94.9072, operator: "Marathon Petroleum", capacity: "593K bpd", country: "USA", region: "North America" },
  { id: "ref-022", name: "Garyville Refinery", type: "refinery", latitude: 30.0596, longitude: -90.6142, operator: "Marathon Petroleum", capacity: "578K bpd", country: "USA", region: "North America" },
  { id: "ref-023", name: "Baytown Refinery", type: "refinery", latitude: 29.7488, longitude: -94.9768, operator: "ExxonMobil", capacity: "560K bpd", country: "USA", region: "North America" },
  { id: "ref-024", name: "Baton Rouge Refinery", type: "refinery", latitude: 30.4942, longitude: -91.2001, operator: "ExxonMobil", capacity: "502K bpd", country: "USA", region: "North America" },
  { id: "ref-025", name: "Whiting Refinery", type: "refinery", latitude: 41.6715, longitude: -87.4950, operator: "BP", capacity: "435K bpd", country: "USA", region: "North America" },
  { id: "ref-026", name: "Los Angeles Refinery", type: "refinery", latitude: 33.9280, longitude: -118.2673, operator: "Marathon Petroleum", capacity: "363K bpd", country: "USA", region: "North America" },
  { id: "ref-027", name: "Scotford Refinery", type: "refinery", latitude: 53.6308, longitude: -113.0253, operator: "Shell / ATCO", capacity: "255K bpd", country: "Canada", region: "North America" },
  { id: "ref-028", name: "Deer Park Refinery", type: "refinery", latitude: 29.7008, longitude: -95.1097, operator: "Pemex / Shell", capacity: "340K bpd", country: "USA", region: "North America" },

  // Europe
  { id: "ref-030", name: "Rotterdam Pernis", type: "refinery", latitude: 51.8831, longitude: 4.3876, operator: "Shell", capacity: "404K bpd", country: "Netherlands", region: "Europe" },
  { id: "ref-031", name: "Antwerp Refinery", type: "refinery", latitude: 51.2714, longitude: 4.3339, operator: "TotalEnergies", capacity: "338K bpd", country: "Belgium", region: "Europe" },
  { id: "ref-032", name: "Fos-sur-Mer Refinery", type: "refinery", latitude: 43.4389, longitude: 4.9271, operator: "Esso (ExxonMobil)", capacity: "133K bpd", country: "France", region: "Europe" },
  { id: "ref-033", name: "Gothenburg Refinery", type: "refinery", latitude: 57.7001, longitude: 11.8348, operator: "Preem", capacity: "220K bpd", country: "Sweden", region: "Europe" },
  { id: "ref-034", name: "Stanlow Refinery", type: "refinery", latitude: 53.2724, longitude: -2.8519, operator: "Essar Oil UK", capacity: "205K bpd", country: "UK", region: "Europe" },
  { id: "ref-035", name: "Schwedt Refinery", type: "refinery", latitude: 53.0450, longitude: 14.2812, operator: "PCK Raffinerie", capacity: "233K bpd", country: "Germany", region: "Europe" },

  // South America
  { id: "ref-040", name: "Paraguana Complex", type: "refinery", latitude: 11.7494, longitude: -70.2094, operator: "PDVSA", capacity: "940K bpd", country: "Venezuela", region: "South America" },
  { id: "ref-041", name: "Paulinia Refinery", type: "refinery", latitude: -22.7537, longitude: -47.1284, operator: "Petrobras", capacity: "434K bpd", country: "Brazil", region: "South America" },

  // ═══════════════════════════════════════════════════════
  // OIL FIELDS — Major production zones
  // ═══════════════════════════════════════════════════════

  // Middle East
  { id: "fld-001", name: "Ghawar Oil Field", type: "oil_field", latitude: 24.2000, longitude: 49.2000, operator: "Saudi Aramco", capacity: "3.8M bpd", country: "Saudi Arabia", region: "Middle East" },
  { id: "fld-002", name: "Safaniya Oil Field", type: "oil_field", latitude: 28.1000, longitude: 49.0000, operator: "Saudi Aramco", capacity: "1.5M bpd", country: "Saudi Arabia", region: "Middle East" },
  { id: "fld-003", name: "Burgan Oil Field", type: "oil_field", latitude: 29.0628, longitude: 47.9795, operator: "Kuwait Oil Co", capacity: "1.7M bpd", country: "Kuwait", region: "Middle East" },
  { id: "fld-004", name: "Rumaila Oil Field", type: "oil_field", latitude: 30.4500, longitude: 47.3500, operator: "BP / CNPC", capacity: "1.5M bpd", country: "Iraq", region: "Middle East" },
  { id: "fld-005", name: "Zakum Oil Field", type: "oil_field", latitude: 24.8500, longitude: 53.7000, operator: "ADNOC", capacity: "750K bpd", country: "UAE", region: "Middle East" },
  { id: "fld-006", name: "West Qurna Oil Field", type: "oil_field", latitude: 31.0500, longitude: 47.1500, operator: "Lukoil / ExxonMobil", capacity: "800K bpd", country: "Iraq", region: "Middle East" },

  // Russia / Central Asia
  { id: "fld-010", name: "Samotlor Oil Field", type: "oil_field", latitude: 61.1800, longitude: 76.7300, operator: "Rosneft", capacity: "520K bpd", country: "Russia", region: "Russia/CIS" },
  { id: "fld-011", name: "Priobskoye Oil Field", type: "oil_field", latitude: 61.5300, longitude: 68.4500, operator: "Rosneft", capacity: "700K bpd", country: "Russia", region: "Russia/CIS" },
  { id: "fld-012", name: "Tengiz Oil Field", type: "oil_field", latitude: 46.1667, longitude: 53.3333, operator: "Chevron (TCO)", capacity: "600K bpd", country: "Kazakhstan", region: "Russia/CIS" },
  { id: "fld-013", name: "Kashagan Oil Field", type: "oil_field", latitude: 46.3000, longitude: 51.5000, operator: "NCOC Consortium", capacity: "370K bpd", country: "Kazakhstan", region: "Russia/CIS" },

  // Africa
  { id: "fld-020", name: "Hassi Messaoud", type: "oil_field", latitude: 31.6800, longitude: 6.0700, operator: "Sonatrach", capacity: "400K bpd", country: "Algeria", region: "Africa" },
  { id: "fld-021", name: "Agbami Oil Field", type: "oil_field", latitude: 4.5000, longitude: 4.5000, operator: "Chevron / NNPC", capacity: "250K bpd", country: "Nigeria", region: "Africa" },
  { id: "fld-022", name: "Jubilee Oil Field", type: "oil_field", latitude: 4.5333, longitude: -3.1333, operator: "Tullow Oil", capacity: "100K bpd", country: "Ghana", region: "Africa" },
  { id: "fld-023", name: "Sharara Oil Field", type: "oil_field", latitude: 27.3500, longitude: 12.4800, operator: "NOC Libya", capacity: "300K bpd", country: "Libya", region: "Africa" },

  // Americas
  { id: "fld-030", name: "Permian Basin (Midland)", type: "oil_field", latitude: 31.9686, longitude: -102.0779, operator: "Multiple operators", capacity: "5.9M bpd", country: "USA", region: "North America" },
  { id: "fld-031", name: "Eagle Ford Shale", type: "oil_field", latitude: 28.9000, longitude: -98.5000, operator: "Multiple operators", capacity: "1.1M bpd", country: "USA", region: "North America" },
  { id: "fld-032", name: "Bakken Formation", type: "oil_field", latitude: 48.1500, longitude: -103.6100, operator: "Multiple operators", capacity: "1.1M bpd", country: "USA", region: "North America" },
  { id: "fld-033", name: "Athabasca Oil Sands", type: "oil_field", latitude: 57.0000, longitude: -111.5000, operator: "Suncor / Syncrude", capacity: "2.9M bpd", country: "Canada", region: "North America" },
  { id: "fld-034", name: "Tupi/Lula Oil Field", type: "oil_field", latitude: -25.2800, longitude: -42.7800, operator: "Petrobras", capacity: "1.0M bpd", country: "Brazil", region: "South America" },
  { id: "fld-035", name: "Orinoco Belt", type: "oil_field", latitude: 8.5000, longitude: -64.0000, operator: "PDVSA / JVs", capacity: "1.3M bpd", country: "Venezuela", region: "South America" },

  // North Sea / Europe
  { id: "fld-040", name: "Johan Sverdrup", type: "oil_field", latitude: 58.9500, longitude: 2.5300, operator: "Equinor", capacity: "755K bpd", country: "Norway", region: "Europe" },
  { id: "fld-041", name: "Ekofisk Oil Field", type: "oil_field", latitude: 56.5433, longitude: 3.2117, operator: "ConocoPhillips", capacity: "150K bpd", country: "Norway", region: "Europe" },
  { id: "fld-042", name: "Forties Oil Field", type: "oil_field", latitude: 57.7500, longitude: 0.9800, operator: "Apache / INEOS", capacity: "80K bpd", country: "UK", region: "Europe" },

  // ═══════════════════════════════════════════════════════
  // OFFSHORE PLATFORMS — Major production hubs
  // ═══════════════════════════════════════════════════════

  { id: "plt-001", name: "Perdido Platform", type: "platform", latitude: 26.1333, longitude: -94.9000, operator: "Shell", capacity: "100K bpd", country: "USA", region: "Gulf of Mexico" },
  { id: "plt-002", name: "Thunder Horse PDQ", type: "platform", latitude: 28.1919, longitude: -88.4961, operator: "BP", capacity: "250K bpd", country: "USA", region: "Gulf of Mexico" },
  { id: "plt-003", name: "Mars-Ursa Platform", type: "platform", latitude: 28.1667, longitude: -89.2167, operator: "Shell", capacity: "250K bpd", country: "USA", region: "Gulf of Mexico" },
  { id: "plt-004", name: "Hibernia Platform", type: "platform", latitude: 46.7500, longitude: -48.7833, operator: "ExxonMobil / Hibernia Mgmt", capacity: "220K bpd", country: "Canada", region: "North Atlantic" },
  { id: "plt-005", name: "Beryl Alpha", type: "platform", latitude: 59.5583, longitude: 1.5067, operator: "Apache / NEO Energy", capacity: "60K bpd", country: "UK", region: "North Sea" },
  { id: "plt-006", name: "Troll A Platform", type: "platform", latitude: 60.6433, longitude: 3.7267, operator: "Equinor", capacity: "Gas + 25K bpd", country: "Norway", region: "North Sea" },
  { id: "plt-007", name: "Bonga FPSO", type: "platform", latitude: 4.0833, longitude: 4.2500, operator: "Shell", capacity: "225K bpd", country: "Nigeria", region: "West Africa" },
  { id: "plt-008", name: "P-76 FPSO (Buzios)", type: "platform", latitude: -24.6000, longitude: -42.0000, operator: "Petrobras", capacity: "150K bpd", country: "Brazil", region: "South America" },
  { id: "plt-009", name: "Kharg Island Terminal", type: "platform", latitude: 29.2333, longitude: 50.3333, operator: "NIOC", capacity: "5M bpd export", country: "Iran", region: "Persian Gulf" },
  { id: "plt-010", name: "Das Island Complex", type: "platform", latitude: 25.1522, longitude: 52.8700, operator: "ADNOC", capacity: "450K bpd", country: "UAE", region: "Persian Gulf" },
];

export async function GET() {
  try {
    return NextResponse.json({
      count: ENERGY_FACILITIES.length,
      data: ENERGY_FACILITIES,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message, data: [] }, { status: 500 });
  }
}
