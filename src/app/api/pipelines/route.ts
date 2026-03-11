import { NextResponse } from "next/server";

// Major global oil and gas pipelines with approximate waypoint coordinates
const PIPELINES: GeoJSON.FeatureCollection = {
  type: "FeatureCollection",
  features: [
    // --- Europe & Russia ---
    {
      type: "Feature",
      properties: { name: "Nord Stream 1", type: "gas", status: "suspended", capacity: "55 bcm/yr", length: "1,224 km", countries: "Russia, Germany" },
      geometry: { type: "LineString", coordinates: [[28.73,59.73],[24.5,59.3],[20.0,58.5],[16.0,56.5],[12.1,54.2]] }
    },
    {
      type: "Feature",
      properties: { name: "Nord Stream 2", type: "gas", status: "suspended", capacity: "55 bcm/yr", length: "1,234 km", countries: "Russia, Germany" },
      geometry: { type: "LineString", coordinates: [[28.73,59.73],[24.0,58.8],[19.5,57.8],[15.5,55.8],[12.1,54.2]] }
    },
    {
      type: "Feature",
      properties: { name: "Druzhba Pipeline", type: "oil", status: "active", capacity: "1.2 mb/d", length: "5,500 km", countries: "Russia, Belarus, Poland, Germany, Ukraine, Czech Republic, Hungary" },
      geometry: { type: "LineString", coordinates: [[52.0,54.0],[45.0,55.0],[37.0,55.5],[31.0,53.5],[27.5,52.5],[24.0,52.0],[21.0,52.0],[17.0,52.0],[14.5,51.5]] }
    },
    {
      type: "Feature",
      properties: { name: "TurkStream", type: "gas", status: "active", capacity: "31.5 bcm/yr", length: "930 km", countries: "Russia, Turkey" },
      geometry: { type: "LineString", coordinates: [[36.7,44.6],[34.0,43.5],[31.5,42.5],[29.5,41.8],[28.8,41.3]] }
    },
    {
      type: "Feature",
      properties: { name: "Trans-Adriatic Pipeline (TAP)", type: "gas", status: "active", capacity: "10 bcm/yr", length: "878 km", countries: "Turkey, Greece, Albania, Italy" },
      geometry: { type: "LineString", coordinates: [[29.0,41.0],[26.5,41.0],[24.0,40.5],[21.0,40.0],[19.8,40.5],[18.5,40.3]] }
    },
    {
      type: "Feature",
      properties: { name: "Yamal-Europe Pipeline", type: "gas", status: "active", capacity: "33 bcm/yr", length: "4,107 km", countries: "Russia, Belarus, Poland, Germany" },
      geometry: { type: "LineString", coordinates: [[68.0,66.5],[60.0,62.0],[50.0,58.0],[40.0,56.0],[30.0,54.0],[24.0,53.0],[20.0,52.5],[16.5,52.5]] }
    },
    {
      type: "Feature",
      properties: { name: "Trans-Anatolian Pipeline (TANAP)", type: "gas", status: "active", capacity: "16 bcm/yr", length: "1,850 km", countries: "Azerbaijan, Georgia, Turkey" },
      geometry: { type: "LineString", coordinates: [[50.0,40.4],[47.0,41.0],[44.5,41.5],[42.0,41.0],[39.0,40.0],[36.0,39.5],[33.0,39.5],[30.0,40.0],[27.0,40.5]] }
    },
    // --- Middle East ---
    {
      type: "Feature",
      properties: { name: "East-West Pipeline (Petroline)", type: "oil", status: "active", capacity: "5 mb/d", length: "1,200 km", countries: "Saudi Arabia" },
      geometry: { type: "LineString", coordinates: [[50.1,26.4],[48.5,25.5],[46.0,24.5],[43.0,23.5],[40.0,23.0],[38.5,22.5],[36.8,24.5]] }
    },
    {
      type: "Feature",
      properties: { name: "Kirkuk-Ceyhan Pipeline", type: "oil", status: "active", capacity: "1.6 mb/d", length: "970 km", countries: "Iraq, Turkey" },
      geometry: { type: "LineString", coordinates: [[44.4,35.5],[43.0,36.0],[41.5,37.0],[39.5,37.5],[37.5,37.5],[36.0,37.0],[35.1,36.9]] }
    },
    {
      type: "Feature",
      properties: { name: "Trans-Arabian Pipeline (Tapline)", type: "oil", status: "suspended", capacity: "0.5 mb/d", length: "1,214 km", countries: "Saudi Arabia, Jordan, Syria, Lebanon" },
      geometry: { type: "LineString", coordinates: [[50.1,26.4],[47.0,29.0],[42.0,31.5],[38.0,32.5],[36.0,33.5],[35.5,34.4]] }
    },
    {
      type: "Feature",
      properties: { name: "IGAT-1 (Iran Gas Trunkline)", type: "gas", status: "active", capacity: "10 bcm/yr", length: "1,100 km", countries: "Iran" },
      geometry: { type: "LineString", coordinates: [[52.0,27.0],[52.5,29.0],[52.5,31.0],[52.0,33.0],[51.5,35.0],[51.4,35.7]] }
    },
    // --- Africa ---
    {
      type: "Feature",
      properties: { name: "Trans-Mediterranean Pipeline (TransMed)", type: "gas", status: "active", capacity: "30.2 bcm/yr", length: "2,475 km", countries: "Algeria, Tunisia, Italy" },
      geometry: { type: "LineString", coordinates: [[1.5,33.0],[3.5,34.5],[7.0,36.5],[9.5,37.5],[11.0,37.0],[12.5,37.5],[14.5,38.5]] }
    },
    {
      type: "Feature",
      properties: { name: "West African Gas Pipeline", type: "gas", status: "active", capacity: "5 bcm/yr", length: "678 km", countries: "Nigeria, Benin, Togo, Ghana" },
      geometry: { type: "LineString", coordinates: [[3.4,6.4],[2.5,6.3],[1.3,6.1],[0.0,5.8],[-1.5,5.5]] }
    },
    {
      type: "Feature",
      properties: { name: "Sumed Pipeline", type: "oil", status: "active", capacity: "2.5 mb/d", length: "320 km", countries: "Egypt" },
      geometry: { type: "LineString", coordinates: [[33.9,28.0],[32.5,29.0],[31.5,29.5],[30.5,30.0],[29.8,31.0]] }
    },
    // --- Americas ---
    {
      type: "Feature",
      properties: { name: "Keystone Pipeline", type: "oil", status: "active", capacity: "0.59 mb/d", length: "3,456 km", countries: "Canada, United States" },
      geometry: { type: "LineString", coordinates: [[-104.6,50.6],[-104.0,49.0],[-100.0,46.0],[-97.5,43.0],[-97.0,40.0],[-97.0,37.0],[-96.0,34.0],[-95.5,30.0],[-95.0,29.5]] }
    },
    {
      type: "Feature",
      properties: { name: "Trans-Alaska Pipeline (TAPS)", type: "oil", status: "active", capacity: "0.5 mb/d", length: "1,288 km", countries: "United States" },
      geometry: { type: "LineString", coordinates: [[-148.5,70.2],[-149.0,68.0],[-149.5,66.0],[-148.5,64.5],[-146.5,63.5],[-146.4,61.1]] }
    },
    {
      type: "Feature",
      properties: { name: "Colonial Pipeline", type: "oil", status: "active", capacity: "2.5 mb/d", length: "8,850 km", countries: "United States" },
      geometry: { type: "LineString", coordinates: [[-95.0,29.5],[-92.0,30.5],[-89.0,30.5],[-87.5,31.5],[-85.0,33.0],[-82.5,34.0],[-80.0,35.5],[-77.5,37.5],[-75.5,39.0],[-74.0,40.5]] }
    },
    {
      type: "Feature",
      properties: { name: "Trans-Mountain Pipeline", type: "oil", status: "active", capacity: "0.89 mb/d", length: "1,150 km", countries: "Canada" },
      geometry: { type: "LineString", coordinates: [[-110.0,53.5],[-114.0,53.5],[-116.5,52.5],[-118.0,51.5],[-120.0,50.5],[-121.5,49.5],[-122.8,49.3]] }
    },
    // --- Central Asia & China ---
    {
      type: "Feature",
      properties: { name: "Central Asia-China Gas Pipeline", type: "gas", status: "active", capacity: "55 bcm/yr", length: "7,000 km", countries: "Turkmenistan, Uzbekistan, Kazakhstan, China" },
      geometry: { type: "LineString", coordinates: [[58.0,38.0],[61.0,39.5],[64.0,40.5],[67.0,41.0],[70.0,41.5],[74.0,40.5],[78.0,39.0],[83.0,40.0],[88.0,40.5],[93.0,40.0],[98.0,38.0],[103.0,36.0],[108.0,35.0]] }
    },
    {
      type: "Feature",
      properties: { name: "Kazakhstan-China Oil Pipeline", type: "oil", status: "active", capacity: "0.4 mb/d", length: "2,228 km", countries: "Kazakhstan, China" },
      geometry: { type: "LineString", coordinates: [[53.0,47.0],[57.0,47.5],[62.0,47.5],[67.0,46.0],[72.0,45.0],[77.0,44.5],[82.0,44.5],[84.5,44.5]] }
    },
    {
      type: "Feature",
      properties: { name: "Power of Siberia", type: "gas", status: "active", capacity: "38 bcm/yr", length: "3,000 km", countries: "Russia, China" },
      geometry: { type: "LineString", coordinates: [[118.0,62.5],[122.0,60.0],[127.0,58.0],[130.0,55.0],[131.0,52.0],[130.0,49.0],[128.0,47.5],[126.0,46.0]] }
    },
    // --- South/Southeast Asia ---
    {
      type: "Feature",
      properties: { name: "Myanmar-China Oil & Gas Pipeline", type: "mixed", status: "active", capacity: "12 bcm/yr + 0.44 mb/d", length: "2,520 km", countries: "Myanmar, China" },
      geometry: { type: "LineString", coordinates: [[93.5,20.2],[95.0,21.5],[97.0,23.0],[99.0,24.5],[101.0,25.0],[103.0,25.5]] }
    },
    {
      type: "Feature",
      properties: { name: "India-Turkmenistan (TAPI)", type: "gas", status: "planned", capacity: "33 bcm/yr", length: "1,814 km", countries: "Turkmenistan, Afghanistan, Pakistan, India" },
      geometry: { type: "LineString", coordinates: [[58.0,38.0],[62.0,36.0],[64.5,34.0],[66.0,32.0],[67.5,30.0],[69.0,28.0],[71.0,26.0]] }
    },
    // --- Southeast Mediterranean ---
    {
      type: "Feature",
      properties: { name: "BTC Pipeline (Baku-Tbilisi-Ceyhan)", type: "oil", status: "active", capacity: "1.2 mb/d", length: "1,768 km", countries: "Azerbaijan, Georgia, Turkey" },
      geometry: { type: "LineString", coordinates: [[50.0,40.4],[47.5,41.5],[44.5,41.7],[42.0,41.0],[39.0,39.5],[37.0,38.0],[35.1,36.9]] }
    },
  ],
};

export async function GET() {
  return NextResponse.json(PIPELINES);
}
