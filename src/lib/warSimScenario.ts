import type { WarSimEntity, WarFaction, WarEntityType } from "@/store/types";

let _idCounter = 0;
function uid(): string {
  return `ws-${++_idCounter}`;
}

function entity(
  type: WarEntityType,
  faction: WarFaction,
  name: string,
  lat: number,
  lng: number,
  spawnTick: number,
  opts: Partial<WarSimEntity> = {}
): WarSimEntity {
  return {
    id: uid(),
    type,
    faction,
    name,
    latitude: lat,
    longitude: lng,
    status: "active",
    phase: tickToPhase(spawnTick),
    spawnTick,
    notes: "",
    ...opts,
  };
}

function tickToPhase(tick: number): number {
  if (tick <= 5) return 0;
  if (tick <= 15) return 1;
  if (tick <= 25) return 2;
  if (tick <= 35) return 3;
  if (tick <= 45) return 4;
  return 5;
}

export function generateScenario(): WarSimEntity[] {
  _idCounter = 0;
  const entities: WarSimEntity[] = [];

  // ─── PHASE 0: PRE-WAR POSTURE (ticks 0-5) ──────────────────────

  // US/Coalition bases
  entities.push(
    entity("base", "us", "US 5th Fleet HQ", 26.23, 50.55, 0, {
      size: 18,
      notes: "Naval Support Activity Bahrain",
    }),
    entity("base", "us", "Al Udeid Air Base", 25.12, 51.31, 0, {
      size: 16,
      notes: "Combined Air Operations Center, Qatar",
    }),
    entity("base", "us", "Al Dhafra Air Base", 24.25, 54.55, 0, {
      size: 14,
      notes: "UAE - F-35 & tanker operations",
    }),
    entity("base", "us", "Camp Arifjan", 29.07, 48.08, 0, {
      size: 12,
      notes: "US Army Central, Kuwait",
    }),
    entity("naval", "us", "CVN-78 Ford CSG", 23.5, 59.5, 0, {
      size: 20,
      notes: "Carrier Strike Group - Arabian Sea",
    }),
    entity("naval", "us", "CVN-77 Bush CSG", 34.5, 30.0, 0, {
      size: 20,
      notes: "Carrier Strike Group - Eastern Med",
    }),
    entity("naval", "us", "DDG Destroyer Patrol", 26.5, 56.2, 0, {
      size: 10,
      notes: "Strait of Hormuz patrol",
    })
  );

  // Israeli bases
  entities.push(
    entity("base", "israel", "Nevatim Air Base", 31.21, 34.72, 0, {
      size: 16,
      notes: "F-35I Adir squadron base",
    }),
    entity("base", "israel", "Ramon Air Base", 30.78, 34.67, 0, {
      size: 14,
      notes: "Southern strike base",
    }),
    entity("base", "israel", "Palmachim", 31.9, 34.68, 0, {
      size: 12,
      notes: "Missile test & space launch",
    }),
    entity("base", "israel", "Tel Nof Air Base", 31.84, 34.82, 0, {
      size: 14,
      notes: "Heavy transport & refueling",
    })
  );

  // Iranian military sites
  entities.push(
    entity("base", "iran", "Natanz Nuclear", 33.72, 51.73, 0, {
      size: 18,
      notes: "Uranium enrichment facility",
    }),
    entity("base", "iran", "Fordow Nuclear", 34.88, 51.58, 0, {
      size: 16,
      notes: "Underground enrichment plant",
    }),
    entity("base", "iran", "Isfahan Nuclear", 32.65, 51.68, 0, {
      size: 14,
      notes: "Uranium conversion facility",
    }),
    entity("base", "iran", "Bushehr NPP", 28.83, 50.89, 0, {
      size: 14,
      notes: "Nuclear power plant",
    }),
    entity("base", "iran", "Parchin Military", 35.52, 51.77, 0, {
      size: 14,
      notes: "Weapons development complex",
    }),
    entity("base", "iran", "Bandar Abbas Naval", 27.18, 56.28, 0, {
      size: 16,
      notes: "IRIN main naval base",
    }),
    entity("base", "iran", "Chabahar Naval", 25.29, 60.62, 0, {
      size: 12,
      notes: "Southeast naval base",
    }),
    entity("naval", "iran", "IRGCN FAC Squadron", 26.9, 55.0, 0, {
      size: 8,
      notes: "Fast attack craft - Strait of Hormuz",
    }),
    entity("base", "iran", "Tabriz Air Base", 38.13, 46.24, 0, {
      size: 12,
      notes: "Northwestern air defense",
    }),
    entity("base", "iran", "Kharg Island", 29.24, 50.33, 0, {
      size: 10,
      notes: "Major oil export terminal",
    })
  );

  // Hezbollah positions
  entities.push(
    entity("base", "hezbollah", "Dahieh HQ", 33.85, 35.49, 0, {
      size: 12,
      notes: "Southern Beirut command center",
    }),
    entity("troops", "hezbollah", "South Lebanon Rocket Sites", 33.25, 35.45, 0, {
      size: 10,
      notes: "Katyusha & Fajr rocket positions",
    }),
    entity("troops", "hezbollah", "Bekaa Valley Depot", 33.85, 36.05, 0, {
      size: 8,
      notes: "Weapons storage & training",
    })
  );

  // Houthi positions
  entities.push(
    entity("base", "houthis", "Sanaa Command", 15.37, 44.19, 0, {
      size: 12,
      notes: "Ansar Allah headquarters",
    }),
    entity("base", "houthis", "Hodeidah Port", 14.80, 42.95, 0, {
      size: 10,
      notes: "Red Sea port & anti-ship base",
    }),
    entity("troops", "houthis", "Saada Stronghold", 16.94, 43.76, 0, {
      size: 8,
      notes: "Northern Yemen stronghold",
    })
  );

  // Iraqi militia positions
  entities.push(
    entity("base", "iraq_militia", "PMF HQ Baghdad", 33.31, 44.37, 0, {
      size: 10,
      notes: "Popular Mobilization Forces HQ",
    }),
    entity("troops", "iraq_militia", "Kata'ib Hezbollah", 32.62, 44.02, 0, {
      size: 8,
      notes: "South of Baghdad positions",
    }),
    entity("troops", "iraq_militia", "Asaib Ahl al-Haq", 36.34, 43.13, 0, {
      size: 8,
      notes: "Mosul area positions",
    })
  );

  // ─── PHASE 1: OPENING STRIKES (ticks 6-15) ─────────────────────

  // Israeli strikes on Iranian nuclear sites
  entities.push(
    entity("missile", "israel", "Strike Natanz", 31.21, 34.72, 6, {
      targetLatitude: 33.72,
      targetLongitude: 51.73,
      originLatitude: 31.21,
      originLongitude: 34.72,
      destroyTick: 12,
      notes: "F-35I + Rampage PGM strike package",
    }),
    entity("missile", "israel", "Strike Fordow", 30.78, 34.67, 7, {
      targetLatitude: 34.88,
      targetLongitude: 51.58,
      originLatitude: 30.78,
      originLongitude: 34.67,
      destroyTick: 13,
      notes: "Bunker-buster strike on underground facility",
    }),
    entity("missile", "israel", "Strike Isfahan", 31.84, 34.82, 8, {
      targetLatitude: 32.65,
      targetLongitude: 51.68,
      originLatitude: 31.84,
      originLongitude: 34.82,
      destroyTick: 14,
      notes: "Stand-off strike on conversion facility",
    })
  );

  // US cruise missile strikes from carriers
  entities.push(
    entity("missile", "us", "TLAM Salvo Alpha", 23.5, 59.5, 8, {
      targetLatitude: 35.52,
      targetLongitude: 51.77,
      originLatitude: 23.5,
      originLongitude: 59.5,
      destroyTick: 14,
      notes: "Tomahawk cruise missiles from CVN-78 Ford",
    }),
    entity("missile", "us", "TLAM Salvo Bravo", 23.5, 59.5, 9, {
      targetLatitude: 27.18,
      targetLongitude: 56.28,
      originLatitude: 23.5,
      originLongitude: 59.5,
      destroyTick: 15,
      notes: "Tomahawks targeting Bandar Abbas naval base",
    }),
    entity("missile", "us", "TLAM Salvo Charlie", 34.5, 30.0, 10, {
      targetLatitude: 33.72,
      targetLongitude: 51.73,
      originLatitude: 34.5,
      originLongitude: 30.0,
      destroyTick: 15,
      notes: "Med fleet Tomahawks on Natanz",
    })
  );

  // US airstrikes on air defenses
  entities.push(
    entity("airstrike", "us", "SEAD Package 1", 38.13, 46.24, 10, {
      destroyTick: 15,
      size: 30,
      notes: "Suppression of enemy air defenses - Tabriz",
    }),
    entity("airstrike", "us", "SEAD Package 2", 35.52, 51.77, 11, {
      destroyTick: 15,
      size: 30,
      notes: "SEAD on Parchin air defense network",
    })
  );

  // ─── PHASE 2: IRANIAN RETALIATION (ticks 16-25) ────────────────

  // Iranian ballistic missiles to Israel
  entities.push(
    entity("missile", "iran", "Shahab-3 Salvo 1", 35.52, 51.77, 16, {
      targetLatitude: 32.08,
      targetLongitude: 34.78,
      originLatitude: 35.52,
      originLongitude: 51.77,
      destroyTick: 22,
      notes: "Ballistic missiles targeting Tel Aviv",
    }),
    entity("missile", "iran", "Shahab-3 Salvo 2", 33.72, 51.73, 17, {
      targetLatitude: 31.21,
      targetLongitude: 34.72,
      originLatitude: 33.72,
      originLongitude: 51.73,
      destroyTick: 23,
      notes: "Ballistic missiles targeting Nevatim AFB",
    }),
    entity("missile", "iran", "Fateh-110 Salvo", 34.88, 51.58, 18, {
      targetLatitude: 31.9,
      targetLongitude: 34.68,
      originLatitude: 34.88,
      originLongitude: 51.58,
      destroyTick: 24,
      notes: "Short-range ballistic missiles on Palmachim",
    })
  );

  // Iranian anti-ship missiles at US fleet
  entities.push(
    entity("missile", "iran", "Noor AShM Alpha", 27.18, 56.28, 18, {
      targetLatitude: 26.5,
      targetLongitude: 56.2,
      originLatitude: 27.18,
      originLongitude: 56.28,
      destroyTick: 22,
      notes: "Anti-ship cruise missile at DDG patrol",
    }),
    entity("missile", "iran", "Khalij Fars ASBM", 26.9, 55.0, 19, {
      targetLatitude: 23.5,
      targetLongitude: 59.5,
      originLatitude: 26.9,
      originLongitude: 55.0,
      destroyTick: 24,
      notes: "Anti-ship ballistic missile at CVN-78",
    })
  );

  // Hezbollah rocket barrage
  entities.push(
    entity("missile", "hezbollah", "Fajr-5 Barrage", 33.25, 35.45, 17, {
      targetLatitude: 32.80,
      targetLongitude: 35.0,
      originLatitude: 33.25,
      originLongitude: 35.45,
      destroyTick: 21,
      notes: "Heavy rocket barrage on northern Israel",
    }),
    entity("missile", "hezbollah", "Zelzal Rockets", 33.85, 36.05, 19, {
      targetLatitude: 32.08,
      targetLongitude: 34.78,
      originLatitude: 33.85,
      originLongitude: 36.05,
      destroyTick: 24,
      notes: "Long-range rockets toward Tel Aviv",
    })
  );

  // Israeli Iron Dome / Arrow intercepts (airstrikes as visual)
  entities.push(
    entity("airstrike", "israel", "Arrow-3 Intercepts", 31.9, 34.68, 20, {
      destroyTick: 24,
      size: 40,
      notes: "Exo-atmospheric ballistic missile intercepts",
    }),
    entity("airstrike", "israel", "Iron Dome North", 32.80, 35.0, 19, {
      destroyTick: 23,
      size: 30,
      notes: "Iron Dome intercepting Hezbollah rockets",
    })
  );

  // ─── PHASE 3: PROXY ESCALATION (ticks 26-35) ───────────────────

  // Houthi anti-ship attacks in Red Sea
  entities.push(
    entity("missile", "houthis", "AShM Red Sea 1", 14.80, 42.95, 26, {
      targetLatitude: 13.5,
      targetLongitude: 43.5,
      originLatitude: 14.80,
      originLongitude: 42.95,
      destroyTick: 30,
      notes: "Anti-ship missile at commercial shipping",
    }),
    entity("missile", "houthis", "Drone Swarm", 15.37, 44.19, 28, {
      targetLatitude: 14.0,
      targetLongitude: 43.0,
      originLatitude: 15.37,
      originLongitude: 44.19,
      destroyTick: 33,
      notes: "Shahed-type drone swarm on Bab el-Mandeb",
    })
  );

  // Iraqi militia strikes on US bases
  entities.push(
    entity("missile", "iraq_militia", "Rocket Strike Al Asad", 33.31, 44.37, 27, {
      targetLatitude: 33.78,
      targetLongitude: 43.58,
      originLatitude: 33.31,
      originLongitude: 44.37,
      destroyTick: 31,
      notes: "107mm rockets at Al Asad Air Base",
    }),
    entity("missile", "iraq_militia", "Drone Attack Erbil", 36.34, 43.13, 29, {
      targetLatitude: 36.24,
      targetLongitude: 44.01,
      originLatitude: 36.34,
      originLongitude: 43.13,
      destroyTick: 33,
      notes: "One-way attack drone at US consulate Erbil",
    })
  );

  // Israeli ground buildup
  entities.push(
    entity("troops", "israel", "Northern Command Buildup", 33.0, 35.5, 28, {
      size: 14,
      notes: "IDF armored divisions mobilizing on Lebanon border",
    }),
    entity("airstrike", "israel", "Lebanon Strike Package", 33.85, 35.49, 30, {
      destroyTick: 34,
      size: 35,
      notes: "Airstrikes on Hezbollah HQ Dahieh",
    })
  );

  // US retaliatory strikes on militias
  entities.push(
    entity("airstrike", "us", "CJTF Strike Iraq", 33.31, 44.37, 30, {
      destroyTick: 34,
      size: 25,
      notes: "Precision strikes on PMF positions Baghdad",
    }),
    entity("airstrike", "us", "Strike Houthis", 15.37, 44.19, 31, {
      destroyTick: 35,
      size: 25,
      notes: "B-2 strikes on Houthi command centers",
    })
  );

  // ─── PHASE 4: NAVAL ENGAGEMENT (ticks 36-45) ───────────────────

  // Carrier group moves to Strait of Hormuz
  entities.push(
    entity("naval", "us", "Ford CSG Forward", 23.5, 59.5, 36, {
      targetLatitude: 26.0,
      targetLongitude: 56.5,
      size: 20,
      destroyTick: 55,
      notes: "Carrier group pushing toward Strait of Hormuz",
    }),
    entity("naval", "us", "ESG Amphibious Group", 24.0, 57.0, 36, {
      targetLatitude: 25.5,
      targetLongitude: 55.0,
      size: 14,
      destroyTick: 55,
      notes: "Expeditionary Strike Group entering Gulf",
    })
  );

  // Iranian naval engagement
  entities.push(
    entity("naval", "iran", "IRGCN Swarm Attack", 26.9, 55.0, 38, {
      targetLatitude: 26.0,
      targetLongitude: 56.5,
      size: 8,
      destroyTick: 44,
      notes: "Fast attack craft swarm toward US fleet",
    }),
    entity("missile", "iran", "Noor AShM Bravo", 27.18, 56.28, 39, {
      targetLatitude: 26.0,
      targetLongitude: 56.5,
      originLatitude: 27.18,
      originLongitude: 56.28,
      destroyTick: 43,
      notes: "Shore-based anti-ship missiles at Ford CSG",
    })
  );

  // Mining attempts
  entities.push(
    entity("naval", "iran", "Mine Layer Alpha", 26.6, 56.1, 37, {
      targetLatitude: 26.4,
      targetLongitude: 56.3,
      size: 6,
      destroyTick: 42,
      notes: "Naval mine-laying in Strait of Hormuz",
    })
  );

  // US response
  entities.push(
    entity("airstrike", "us", "Anti-Surface Warfare", 27.18, 56.28, 40, {
      destroyTick: 44,
      size: 35,
      notes: "F/A-18 strikes on Bandar Abbas naval assets",
    }),
    entity("airstrike", "us", "MCM Operations", 26.5, 56.2, 41, {
      destroyTick: 45,
      size: 20,
      notes: "Mine countermeasure operations in Strait",
    })
  );

  // ─── PHASE 5: SUSTAINED OPS (ticks 46-60) ──────────────────────

  // Multi-front airstrikes
  entities.push(
    entity("airstrike", "us", "Strategic Strike Wave 3", 33.72, 51.73, 46, {
      destroyTick: 52,
      size: 40,
      notes: "B-2 heavy strikes on remaining nuclear infrastructure",
    }),
    entity("airstrike", "israel", "F-35 Strike Package", 28.83, 50.89, 48, {
      destroyTick: 54,
      size: 30,
      notes: "Deep strike on Bushehr area military targets",
    }),
    entity("airstrike", "us", "Sustained SEAD", 38.13, 46.24, 50, {
      destroyTick: 56,
      size: 25,
      notes: "Continued suppression of air defenses",
    })
  );

  // Iranian last-ditch efforts
  entities.push(
    entity("missile", "iran", "Emad MRBM Salvo", 35.52, 51.77, 48, {
      targetLatitude: 25.12,
      targetLongitude: 51.31,
      originLatitude: 35.52,
      originLongitude: 51.77,
      destroyTick: 54,
      notes: "Medium-range ballistic missiles at Al Udeid",
    }),
    entity("missile", "iran", "Last Shahab Salvo", 33.72, 51.73, 50, {
      targetLatitude: 31.21,
      targetLongitude: 34.72,
      originLatitude: 33.72,
      originLongitude: 51.73,
      destroyTick: 56,
      notes: "Remaining Shahab-3 inventory launched at Israel",
    })
  );

  // Troop movements
  entities.push(
    entity("troops", "israel", "IDF Lebanon Incursion", 33.1, 35.2, 50, {
      targetLatitude: 33.4,
      targetLongitude: 35.4,
      size: 16,
      notes: "Ground forces moving into southern Lebanon",
    }),
    entity("troops", "us", "USMC Forward Element", 25.5, 55.0, 52, {
      size: 12,
      notes: "Marine expeditionary unit securing Gulf ports",
    })
  );

  // Gradual ceasefire
  entities.push(
    entity("airstrike", "us", "Final Strike Package", 34.88, 51.58, 54, {
      destroyTick: 58,
      size: 20,
      notes: "Last coordinated strikes before ceasefire",
    })
  );

  return entities;
}
