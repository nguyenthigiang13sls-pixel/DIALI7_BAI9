// Geographically projected coordinates for Africa (viewBox 0 0 800 840)
// Projection: lon [-20..55] -> x [120..690], lat [38..-36] -> y [65..735]

export const MAP_WIDTH = 800;
export const MAP_HEIGHT = 820;

export function project(lon: number, lat: number): [number, number] {
  const x = 120 + (lon + 20) * 7.6;
  const y = 65 + (38 - lat) * 9.054;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

export function pointsToPath(pts: Array<[number, number]>, close = true): string {
  if (pts.length === 0) return '';
  const projected = pts.map(([lon, lat]) => project(lon, lat));
  const [fx, fy] = projected[0];
  let d = `M ${fx} ${fy}`;
  for (let i = 1; i < projected.length; i++) {
    const [x, y] = projected[i];
    d += ` L ${x} ${y}`;
  }
  if (close) d += ' Z';
  return d;
}

export const LAT_CANCER_Y = project(0, 23.45)[1]; // ~196.7
export const LAT_EQUATOR_Y = project(0, 0)[1]; // ~409.1
export const LAT_CAPRICORN_Y = project(0, -23.45)[1]; // ~621.4

// Detailed real-world coastline of mainland Africa (counter-clockwise from Strait of Gibraltar)
const AFRICA_MAINLAND_COORDS: Array<[number, number]> = [
  [-5.6, 35.8], [-9.2, 32.3], [-10.0, 29.5], [-13.2, 27.1], [-16.0, 23.7],
  [-17.0, 20.8], [-16.5, 17.5], [-17.5, 14.7], [-16.6, 12.6], [-13.7, 9.5],
  [-11.5, 6.8], [-8.0, 4.4], [-4.0, 5.2], [0.5, 5.6], [3.5, 6.4],
  [6.0, 4.4], [8.8, 4.0], [9.4, 1.0], [8.9, -1.5], [11.6, -4.5],
  [12.3, -6.1], [13.2, -9.0], [12.3, -12.5], [11.8, -16.5], [12.8, -19.5],
  [14.5, -22.9], [15.4, -26.5], [16.5, -28.6], [18.0, -32.2], [18.4, -34.2],
  [20.0, -34.8], [22.5, -34.1], [25.6, -33.9], [28.0, -33.0], [31.0, -29.9],
  [32.9, -26.0], [35.4, -23.8], [34.9, -19.8], [36.9, -17.9], [40.5, -14.8],
  [40.6, -11.0], [39.3, -6.8], [40.2, -3.2], [41.6, -1.2], [44.2, 1.2],
  [47.8, 4.6], [50.4, 8.2], [51.3, 11.8], [48.5, 11.3], [43.4, 11.5],
  [43.2, 12.7], [41.5, 15.0], [38.9, 18.2], [37.3, 21.2], [35.6, 24.1],
  [33.8, 27.6], [32.5, 30.0], [32.3, 31.3], [29.8, 31.2], [25.1, 31.6],
  [21.2, 32.8], [19.8, 31.2], [15.3, 32.2], [11.5, 33.4], [10.4, 34.8],
  [11.0, 36.9], [8.6, 36.9], [4.0, 36.8], [0.5, 35.9], [-2.2, 35.2],
  [-4.5, 35.2],
];

// Madagascar
const MADAGASCAR_COORDS: Array<[number, number]> = [
  [49.3, -12.0], [47.2, -14.8], [45.0, -16.8], [44.0, -19.8], [43.6, -23.4],
  [44.5, -25.4], [47.0, -25.0], [48.3, -21.2], [49.4, -17.8], [50.2, -15.3],
];

// Neighboring Southern Europe silhouette (contextual only, clipped at top)
const EUROPE_COORDS: Array<[number, number]> = [
  [-9.5, 37.0], [-9.2, 39.5], [10.0, 39.5], [29.0, 39.5], [26.0, 37.0],
  [22.5, 36.8], [19.5, 37.8], [15.5, 37.9], [12.5, 38.2], [10.2, 38.8],
  [5.0, 39.0], [1.0, 38.8], [-1.5, 36.8], [-5.6, 36.0], [-8.8, 37.0],
];

// Neighboring Arabian Peninsula / Asia silhouette (east of Red Sea)
const ASIA_COORDS: Array<[number, number]> = [
  [32.5, 31.3], [34.5, 31.5], [37.0, 34.5], [56.0, 34.5], [56.0, 14.0],
  [52.5, 15.5], [47.0, 13.5], [43.5, 12.7], [42.6, 15.8], [40.2, 19.5],
  [38.8, 22.8], [36.5, 26.2], [34.9, 29.5], [33.5, 28.1], [32.7, 30.0],
];

export const AFRICA_PATH = pointsToPath(AFRICA_MAINLAND_COORDS);
export const MADAGASCAR_PATH = pointsToPath(MADAGASCAR_COORDS);
export const EUROPE_PATH = pointsToPath(EUROPE_COORDS);
export const ASIA_PATH = pointsToPath(ASIA_COORDS);

// Major Terrain regions (Trạm 2)
export const SAHARA_PATH = pointsToPath([
  [-15.5, 24.5], [-10.0, 28.2], [-2.0, 30.5], [9.0, 30.8], [18.5, 29.2],
  [28.5, 28.8], [33.0, 24.5], [31.5, 18.0], [22.0, 16.8], [10.0, 16.2],
  [-4.0, 16.5], [-14.0, 17.8],
]);

export const EAST_PLATEAU_PATH = pointsToPath([
  [33.5, 12.5], [42.5, 10.5], [48.5, 7.5], [42.5, -2.5], [38.5, -11.5],
  [33.5, -12.0], [30.0, -5.0], [29.8, 3.5],
]);

export const CONGO_BASIN_PATH = pointsToPath([
  [14.0, 3.5], [22.0, 5.0], [28.0, 2.5], [28.5, -5.5], [23.5, -8.5],
  [16.5, -6.5], [13.5, -2.0],
]);

export const CHAD_BASIN_PATH = pointsToPath([
  [10.5, 17.5], [17.5, 18.2], [21.0, 14.0], [19.5, 9.5], [13.5, 9.2],
  [10.0, 12.5],
]);

export const ATLAS_MOUNTAINS_COORDS: Array<[number, number]> = [
  [-8.5, 31.0], [-5.2, 32.3], [-1.5, 33.8], [2.5, 34.9], [6.5, 35.8], [9.5, 36.2],
];

// Rivers & Lakes (Trạm 5)
export const NILE_RIVER_PATH = pointsToPath([
  [33.0, -0.5], [32.5, 2.5], [31.6, 5.5], [31.5, 9.5], [32.5, 15.6],
  [33.8, 19.2], [31.2, 22.0], [32.6, 25.7], [31.2, 28.5], [31.2, 31.4],
], false);

export const CONGO_RIVER_PATH = pointsToPath([
  [27.2, -9.5], [25.8, -5.0], [25.2, 0.5], [22.0, 2.1], [18.5, 1.0],
  [16.5, -2.0], [15.3, -4.3], [12.3, -6.0],
], false);

export const NIGER_RIVER_PATH = pointsToPath([
  [-9.5, 9.5], [-6.5, 13.5], [-3.0, 16.8], [1.5, 15.2], [3.5, 12.0],
  [5.5, 8.5], [6.4, 4.7],
], false);

export const ZAMBEZI_RIVER_PATH = pointsToPath([
  [24.0, -11.5], [23.2, -15.5], [26.0, -17.9], [30.0, -15.8], [33.5, -16.2],
  [36.2, -18.8],
], false);

export const LAKE_VICTORIA_POS = project(33.0, -1.2);
export const LAKE_TANGANYIKA_POS = project(29.5, -6.2);
export const LAKE_CHAD_POS = project(14.3, 13.2);
export const LAKE_MALAWI_POS = project(34.6, -12.0);

// Interactive flow-tracing checkpoints for Station 5
export const NILE_TRACE_POINTS = [
  { id: 'n1', label: 'Hồ Victoria (nguồn)', pos: project(33.0, -0.5) },
  { id: 'n2', label: 'Thượng lưu', pos: project(31.5, 9.5) },
  { id: 'n3', label: 'Trung lưu (hợp lưu)', pos: project(32.5, 15.6) },
  { id: 'n4', label: 'Hạ lưu (Ai Cập)', pos: project(31.4, 25.5) },
  { id: 'n5', label: 'Cửa biển Địa Trung Hải', pos: project(31.2, 31.3) },
];

export const CONGO_TRACE_POINTS = [
  { id: 'c1', label: 'Thượng lưu (cao nguyên)', pos: project(27.2, -9.5) },
  { id: 'c2', label: 'Vượt Xích đạo lên bắc', pos: project(25.2, 0.5) },
  { id: 'c3', label: 'Vòng cung qua Bồn địa', pos: project(19.5, 1.5) },
  { id: 'c4', label: 'Cửa biển Đại Tây Dương', pos: project(12.3, -6.0) },
];

// Climate bands (Trạm 4) clipped inside Africa shape
export interface ClimateZoneDef {
  id: 'equatorial' | 'subequatorial' | 'tropical' | 'subtropical';
  label: string;
  color: string;
  bands: Array<{ y1: number; y2: number }>;
}

export const CLIMATE_ZONES: ClimateZoneDef[] = [
  {
    id: 'subtropical',
    label: 'Cận nhiệt',
    color: '#93c572', // olive Mediterranean green
    bands: [
      { y1: 60, y2: project(0, 30.0)[1] }, // North Africa Mediterranean strip
      { y1: project(0, -29.0)[1], y2: 750 }, // Southern tip of Africa
    ],
  },
  {
    id: 'tropical',
    label: 'Nhiệt đới',
    color: '#f2c14e', // warm desert/tropical gold
    bands: [
      { y1: project(0, 30.0)[1], y2: project(0, 15.0)[1] }, // Sahara / North tropical
      { y1: project(0, -17.5)[1], y2: project(0, -29.0)[1] }, // Namib / Kalahari / South tropical
    ],
  },
  {
    id: 'subequatorial',
    label: 'Cận xích đạo',
    color: '#7ec850', // lush savanna green
    bands: [
      { y1: project(0, 15.0)[1], y2: project(0, 5.2)[1] }, // Sahel / Sudan savanna north
      { y1: project(0, -5.2)[1], y2: project(0, -17.5)[1] }, // Southern savanna
    ],
  },
  {
    id: 'equatorial',
    label: 'Xích đạo',
    color: '#1e8449', // deep rainforest emerald
    bands: [{ y1: project(0, 5.2)[1], y2: project(0, -5.2)[1] }],
  },
];
