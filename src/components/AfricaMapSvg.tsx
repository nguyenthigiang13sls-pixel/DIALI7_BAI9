import React from 'react';
import {
  AFRICA_PATH,
  ASIA_PATH,
  ATLAS_MOUNTAINS_COORDS,
  CHAD_BASIN_PATH,
  CLIMATE_ZONES,
  CONGO_BASIN_PATH,
  CONGO_RIVER_PATH,
  EAST_PLATEAU_PATH,
  EUROPE_PATH,
  LAKE_CHAD_POS,
  LAKE_MALAWI_POS,
  LAKE_TANGANYIKA_POS,
  LAKE_VICTORIA_POS,
  LAT_CAPRICORN_Y,
  LAT_CANCER_Y,
  LAT_EQUATOR_Y,
  MADAGASCAR_PATH,
  MAP_HEIGHT,
  MAP_WIDTH,
  NIGER_RIVER_PATH,
  NILE_RIVER_PATH,
  project,
  SAHARA_PATH,
  ZAMBEZI_RIVER_PATH,
} from '../data/africaGeo';

interface AfricaMapSvgProps {
  mode: 'journey' | 'location' | 'terrain' | 'minerals' | 'climate' | 'rivers';
  showLatitudes?: boolean;
  showNeighbors?: boolean;
  highlightClimate?: string | null;
  zoomTarget?: { x: number; y: number; scale: number } | null;
  children?: React.ReactNode;
  className?: string;
}

export const AfricaMapSvg: React.FC<AfricaMapSvgProps> = ({
  mode,
  showLatitudes = false,
  showNeighbors = true,
  highlightClimate = null,
  zoomTarget = null,
  children,
  className = '',
}) => {
  const clipId = `africa-clip-${mode}`;
  const gradOceanId = `ocean-grad-${mode}`;
  const landGradId = `land-grad-${mode}`;

  // Smooth zoom transform for Station 2 terrain exploration
  const transformStyle = zoomTarget
    ? {
        transform: `translate(${MAP_WIDTH / 2 - zoomTarget.x * zoomTarget.scale}px, ${MAP_HEIGHT / 2 - zoomTarget.y * zoomTarget.scale}px) scale(${zoomTarget.scale})`,
        transformOrigin: '0 0',
        transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
      }
    : {
        transform: 'translate(0px, 0px) scale(1)',
        transformOrigin: '0 0',
        transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
      };

  const landFill =
    mode === 'minerals'
      ? '#efe6c9'
      : mode === 'rivers'
      ? '#e8f3d6'
      : mode === 'terrain'
      ? '#e4cf98'
      : `url(#${landGradId})`;

  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      className={`w-full h-auto block select-none rounded-2xl overflow-hidden ${className}`}
      role="img"
      aria-label="Bản đồ châu Phi tương tác"
    >
      <defs>
        <linearGradient id={gradOceanId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bde8f6" />
          <stop offset="50%" stopColor="#9cd8ed" />
          <stop offset="100%" stopColor="#7bc4e0" />
        </linearGradient>

        <linearGradient id={landGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3dda2" />
          <stop offset="32%" stopColor="#ecd08c" />
          <stop offset="52%" stopColor="#b8db8e" />
          <stop offset="76%" stopColor="#e5d08a" />
          <stop offset="100%" stopColor="#c7dc9b" />
        </linearGradient>

        <clipPath id={clipId}>
          <path d={AFRICA_PATH} />
          <path d={MADAGASCAR_PATH} />
        </clipPath>
      </defs>

      {/* Ocean backdrop */}
      <rect x="0" y="0" width={MAP_WIDTH} height={MAP_HEIGHT} fill={`url(#${gradOceanId})`} />

      {/* Subtle ocean wave lines */}
      <g stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.45">
        <path d="M55 240 Q70 232 85 240 T115 240" fill="none" />
        <path d="M70 590 Q85 582 100 590 T130 590" fill="none" />
        <path d="M620 350 Q635 342 650 350 T680 350" fill="none" />
        <path d="M660 640 Q675 632 690 640 T720 640" fill="none" />
        <path d="M160 695 Q175 687 190 695 T220 695" fill="none" />
      </g>

      <g style={transformStyle}>
        {/* Neighboring continents (soft muted context) */}
        {showNeighbors && (
          <g>
            <path d={EUROPE_PATH} fill="#dfe7e2" stroke="#99b0a4" strokeWidth="1.8" />
            <path d={ASIA_PATH} fill="#e6e1d3" stroke="#b3aa93" strokeWidth="1.8" />
          </g>
        )}

        {/* Africa subtle drop shadow */}
        <path d={AFRICA_PATH} fill="#508ea8" opacity="0.22" transform="translate(6, 8)" />
        <path d={MADAGASCAR_PATH} fill="#508ea8" opacity="0.22" transform="translate(6, 8)" />

        {/* Africa base landmass */}
        <path d={AFRICA_PATH} fill={landFill} stroke="#6b5c3e" strokeWidth="2.8" strokeLinejoin="round" />
        <path d={MADAGASCAR_PATH} fill={landFill} stroke="#6b5c3e" strokeWidth="2.4" strokeLinejoin="round" />

        {/* Clipped thematic layers inside Africa */}
        <g clipPath={`url(#${clipId})`}>
          {/* Climate mode bands */}
          {mode === 'climate' &&
            CLIMATE_ZONES.map((zone) => {
              const isActive = !highlightClimate || highlightClimate === zone.id;
              return (
                <g key={zone.id} opacity={isActive ? 0.92 : 0.25} style={{ transition: 'opacity 220ms ease' }}>
                  {zone.bands.map((b, idx) => (
                    <rect
                      key={`${zone.id}-${idx}`}
                      x="0"
                      y={b.y1}
                      width={MAP_WIDTH}
                      height={b.y2 - b.y1}
                      fill={zone.color}
                    />
                  ))}
                </g>
              );
            })}

          {/* Terrain relief overlays */}
          {(mode === 'terrain' || mode === 'journey') && (
            <g>
              <path
                d={SAHARA_PATH}
                fill="#f6cf7c"
                opacity={mode === 'terrain' ? 0.85 : 0.45}
                stroke={mode === 'terrain' ? '#d49d35' : 'none'}
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <path
                d={CHAD_BASIN_PATH}
                fill="#cbe3a4"
                opacity={mode === 'terrain' ? 0.85 : 0.25}
                stroke={mode === 'terrain' ? '#6d9b42' : 'none'}
                strokeWidth="1.5"
              />
              <path
                d={CONGO_BASIN_PATH}
                fill="#7ac16b"
                opacity={mode === 'terrain' ? 0.85 : 0.45}
                stroke={mode === 'terrain' ? '#2e7d32' : 'none'}
                strokeWidth="1.6"
              />
              <path
                d={EAST_PLATEAU_PATH}
                fill="#c98e4e"
                opacity={mode === 'terrain' ? 0.82 : 0.35}
                stroke={mode === 'terrain' ? '#7c4d1f' : 'none'}
                strokeWidth="1.6"
              />

              {/* Sand dune marks inside Sahara */}
              {mode === 'terrain' && (
                <g stroke="#d19a34" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.65">
                  <path d="M260 205 Q275 196 290 205" />
                  <path d="M310 185 Q325 176 340 185" />
                  <path d="M380 212 Q395 203 410 212" />
                  <path d="M445 196 Q460 187 475 196" />
                </g>
              )}

              {/* Atlas mountain peaks */}
              <g>
                {ATLAS_MOUNTAINS_COORDS.map(([lon, lat], i) => {
                  const [px, py] = project(lon, lat);
                  return (
                    <polygon
                      key={i}
                      points={`${px - 10},${py + 7} ${px},${py - 10} ${px + 10},${py + 7}`}
                      fill="#8d5524"
                      stroke="#593212"
                      strokeWidth="1.2"
                    />
                  );
                })}
              </g>

              {/* Mount Kilimanjaro icon on East African Plateau */}
              {mode === 'terrain' && (() => {
                const [kx, ky] = project(37.3, -3.1);
                return (
                  <g>
                    <polygon
                      points={`${kx - 13},${ky + 10} ${kx},${ky - 13} ${kx + 13},${ky + 10}`}
                      fill="#6e4220"
                      stroke="#4a2b13"
                      strokeWidth="1.4"
                    />
                    <polygon
                      points={`${kx - 4.5},${ky - 5} ${kx},${ky - 13} ${kx + 4.5},${ky - 5} ${kx},${ky - 7}`}
                      fill="#ffffff"
                    />
                  </g>
                );
              })()}
            </g>
          )}

          {/* Faint rivers context in all non-mineral modes */}
          {mode !== 'minerals' && (
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={NIGER_RIVER_PATH} stroke="#2b8cbe" strokeWidth={mode === 'rivers' ? 3 : 1.6} opacity={mode === 'rivers' ? 0.5 : 0.35} />
              <path d={ZAMBEZI_RIVER_PATH} stroke="#2b8cbe" strokeWidth={mode === 'rivers' ? 3 : 1.6} opacity={mode === 'rivers' ? 0.5 : 0.35} />
              <path
                d={NILE_RIVER_PATH}
                stroke={mode === 'rivers' ? '#0284c7' : '#3896c9'}
                strokeWidth={mode === 'rivers' ? 5.2 : 2.3}
                opacity={mode === 'rivers' ? 0.9 : 0.45}
              />
              <path
                d={CONGO_RIVER_PATH}
                stroke={mode === 'rivers' ? '#0284c7' : '#3896c9'}
                strokeWidth={mode === 'rivers' ? 5.2 : 2.3}
                opacity={mode === 'rivers' ? 0.9 : 0.45}
              />
              {/* Animated water sheen on main rivers in rivers mode */}
              {mode === 'rivers' && (
                <>
                  <path
                    d={NILE_RIVER_PATH}
                    stroke="#bae6fd"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    className="animate-river-flow"
                  />
                  <path
                    d={CONGO_RIVER_PATH}
                    stroke="#bae6fd"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    className="animate-river-flow"
                  />
                </>
              )}
              {/* Major lakes */}
              <ellipse
                cx={LAKE_VICTORIA_POS[0]}
                cy={LAKE_VICTORIA_POS[1]}
                rx={mode === 'rivers' ? 12 : 7}
                ry={mode === 'rivers' ? 14 : 8}
                fill="#0ea5e9"
                stroke="#0369a1"
                strokeWidth={mode === 'rivers' ? 2 : 1}
              />
              <ellipse
                cx={LAKE_TANGANYIKA_POS[0]}
                cy={LAKE_TANGANYIKA_POS[1]}
                rx="3.5"
                ry="15"
                fill="#38bdf8"
                opacity="0.8"
                transform={`rotate(-10 ${LAKE_TANGANYIKA_POS[0]} ${LAKE_TANGANYIKA_POS[1]})`}
              />
              <ellipse
                cx={LAKE_MALAWI_POS[0]}
                cy={LAKE_MALAWI_POS[1]}
                rx="3.5"
                ry="12"
                fill="#38bdf8"
                opacity="0.75"
              />
              <ellipse
                cx={LAKE_CHAD_POS[0]}
                cy={LAKE_CHAD_POS[1]}
                rx="6"
                ry="5"
                fill="#38bdf8"
                opacity="0.75"
              />
            </g>
          )}
        </g>

        {/* Crisp continent border on top of clipped layers */}
        <path d={AFRICA_PATH} fill="none" stroke="#5b4d31" strokeWidth="2.8" strokeLinejoin="round" />
        <path d={MADAGASCAR_PATH} fill="none" stroke="#5b4d31" strokeWidth="2.2" strokeLinejoin="round" />

        {/* Latitude reference lines: Tropic of Cancer, Equator, Tropic of Capricorn */}
        {showLatitudes && (
          <g>
            {/* Tropic of Cancer */}
            <line x1="18" y1={LAT_CANCER_Y} x2={MAP_WIDTH - 18} y2={LAT_CANCER_Y} stroke="#c2410c" strokeWidth="1.8" strokeDasharray="7 5" opacity="0.85" />
            <rect x="20" y={LAT_CANCER_Y - 19} width="128" height="17" rx="4" fill="#fff7ed" opacity="0.92" />
            <text x="26" y={LAT_CANCER_Y - 6} fontSize="11.5" fontWeight="700" fill="#9a3412">
              Chí tuyến Bắc (23°27′B)
            </text>

            {/* Equator */}
            <line x1="18" y1={LAT_EQUATOR_Y} x2={MAP_WIDTH - 18} y2={LAT_EQUATOR_Y} stroke="#dc2626" strokeWidth="2.4" strokeDasharray="9 5" />
            <rect x="20" y={LAT_EQUATOR_Y - 20} width="96" height="18" rx="4" fill="#fef2f2" opacity="0.94" />
            <text x="26" y={LAT_EQUATOR_Y - 6} fontSize="12" fontWeight="700" fill="#b91c1c">
              Xích đạo (0°)
            </text>

            {/* Tropic of Capricorn */}
            <line x1="18" y1={LAT_CAPRICORN_Y} x2={MAP_WIDTH - 18} y2={LAT_CAPRICORN_Y} stroke="#c2410c" strokeWidth="1.8" strokeDasharray="7 5" opacity="0.85" />
            <rect x="20" y={LAT_CAPRICORN_Y - 19} width="132" height="17" rx="4" fill="#fff7ed" opacity="0.92" />
            <text x="26" y={LAT_CAPRICORN_Y - 6} fontSize="11.5" fontWeight="700" fill="#9a3412">
              Chí tuyến Nam (23°27′N)
            </text>
          </g>
        )}

        {/* Compass rose in bottom left */}
        <g transform="translate(64, 742)">
          <circle cx="0" cy="0" r="24" fill="#ffffff" opacity="0.85" stroke="#5b7a94" strokeWidth="1.8" />
          <polygon points="0,-18 5,0 0,-3 -5,0" fill="#dc2626" />
          <polygon points="0,18 5,0 0,3 -5,0" fill="#1e3a5f" />
          <polygon points="18,0 0,-5 3,0 0,5" fill="#1e3a5f" opacity="0.6" />
          <polygon points="-18,0 0,-5 -3,0 0,5" fill="#1e3a5f" opacity="0.6" />
          <text x="0" y="-21" textAnchor="middle" fontSize="10" fontWeight="800" fill="#b91c1c">B</text>
        </g>

        {/* Interactive overlay children rendered inside the same coordinate space */}
        {children}
      </g>
    </svg>
  );
};
