export function formatCoord(value: number, isLat: boolean): string {
  const dir = isLat ? (value >= 0 ? "N" : "S") : value >= 0 ? "E" : "W";
  return `${Math.abs(value).toFixed(4)}${dir}`;
}

export function formatAltitude(meters: number): string {
  const feet = meters * 3.28084;
  if (feet > 1000) return `FL${Math.round(feet / 100)}`;
  return `${Math.round(feet)} ft`;
}

export function formatSpeed(ms: number): string {
  const knots = ms * 1.94384;
  return `${Math.round(knots)} kts`;
}

export function formatSpeedKmh(ms: number): string {
  return `${Math.round(ms * 3.6)} km/h`;
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}

export function formatDistanceNm(km: number): string {
  const nm = km * 0.539957;
  return `${nm.toFixed(1)} nm`;
}

export function formatDistanceMi(km: number): string {
  const mi = km * 0.621371;
  return `${mi.toFixed(1)} mi`;
}

export function formatBearing(degrees: number): string {
  return `${degrees.toFixed(1)}\u00B0`;
}

export function formatUTCTime(date: Date): string {
  return date.toISOString().replace("T", " ").substring(0, 19) + " UTC";
}

export function formatLocalTime(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const y = date.getFullYear();
  const mo = pad(date.getMonth() + 1);
  const d = pad(date.getDate());
  const h = pad(date.getHours());
  const mi = pad(date.getMinutes());
  const s = pad(date.getSeconds());
  const tz = -date.getTimezoneOffset();
  const tzH = pad(Math.floor(Math.abs(tz) / 60));
  const tzM = pad(Math.abs(tz) % 60);
  const tzSign = tz >= 0 ? "+" : "-";
  return `${y}-${mo}-${d} ${h}:${mi}:${s} ${tzSign}${tzH}:${tzM}`;
}

export function formatMagnitude(mag: number): string {
  return `M${mag.toFixed(1)}`;
}

export function timeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 5) return "just now";
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  return `${Math.floor(seconds / 3600)}h ago`;
}
