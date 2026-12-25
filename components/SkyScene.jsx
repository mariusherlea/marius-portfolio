
"use client";

import { useEffect, useState } from "react";
import * as SunCalc from "suncalc";

import {
  getCurrentWeather,
  getWeatherDescription,
} from "./weather";

const LATITUDE = 51.95;
const LONGITUDE = 5.52;

const WIDTH = 800;
const HEIGHT = 400;
const HORIZON = 315;

// Deterministic star distribution
const STARS = Array.from({ length: 85 }, (_, i) => {
  const random = (seed) => {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  };

  return {
    x: 20 + random(i + 1) * 760,
    y: 45 + random(i + 101) * 225,
    r: 0.5 + random(i + 201) * 1.3,
    opacity: 0.35 + random(i + 301) * 0.65,
    duration: 2 + random(i + 401) * 4,
  };
});

// Cloud configurations
const CLOUDS = [
  { x: -180, y: 85, scale: 1.1, duration: 85 },
  { x: 100, y: 145, scale: 0.8, duration: 110 },
  { x: 350, y: 75, scale: 1.3, duration: 95 },
  { x: 570, y: 180, scale: 0.9, duration: 120 },
  { x: 760, y: 110, scale: 1.15, duration: 100 },
  { x: 200, y: 225, scale: 0.75, duration: 130 },
  { x: 500, y: 250, scale: 0.9, duration: 115 },
];

// Deterministic weather particles
const RAIN_DROPS = Array.from({ length: 100 }, (_, i) => {
  const random = (seed) => {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  };

  return {
    x: random(i + 10) * WIDTH,
    y: random(i + 110) * HEIGHT,
    length: 8 + random(i + 210) * 12,
    duration: 0.45 + random(i + 310) * 0.45,
    delay: random(i + 410) * 2,
  };
});

const SNOWFLAKES = Array.from({ length: 65 }, (_, i) => {
  const random = (seed) => {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  };

  return {
    x: random(i + 20) * WIDTH,
    y: random(i + 120) * HEIGHT,
    r: 1 + random(i + 220) * 2.2,
    drift: -35 + random(i + 320) * 70,
    duration: 5 + random(i + 420) * 7,
    delay: random(i + 520) * 8,
  };
});

// Astronomical projection
function getCelestialPosition(altitude, azimuth) {
  const MIN_AZIMUTH = 70;
  const MAX_AZIMUTH = 290;

  const visible =
    altitude > 0 &&
    azimuth >= MIN_AZIMUTH &&
    azimuth <= MAX_AZIMUTH;

  const x =
    ((azimuth - MIN_AZIMUTH) /
      (MAX_AZIMUTH - MIN_AZIMUTH)) *
    WIDTH;

  const altitudeRadians = (altitude * Math.PI) / 180;

  const y =
    HORIZON - Math.sin(altitudeRadians) * 270;

  return {
    x,
    y,
    visible,
  };
}

// Color interpolation
function interpolateColor(a, b, amount) {
  const t = Math.max(0, Math.min(1, amount));

  const parse = (hex) => [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];

  const first = parse(a);
  const second = parse(b);

  return (
    "#" +
    first
      .map((value, i) =>
        Math.round(value + (second[i] - value) * t)
          .toString(16)
          .padStart(2, "0")
      )
      .join("")
  );
}

// Dynamic sky colors based on solar altitude in degrees
function getSkyColors(altitude) {
  const stages = [
    { altitude: -18, top: "#080f24", bottom: "#20213d" },
    { altitude: -12, top: "#182544", bottom: "#665071" },
    { altitude: -6, top: "#344b70", bottom: "#e99b79" },
    { altitude: 0, top: "#397db3", bottom: "#e9a17e" },
    { altitude: 15, top: "#397db3", bottom: "#c5e8f4" },
    { altitude: 60, top: "#2876b8", bottom: "#c5e8f4" },
  ];

  let index = 0;

  while (
    index < stages.length - 2 &&
    altitude > stages[index + 1].altitude
  ) {
    index++;
  }

  const first = stages[index];
  const second = stages[index + 1];

  const amount =
    (altitude - first.altitude) /
    (second.altitude - first.altitude);

  return {
    top: interpolateColor(first.top, second.top, amount),
    bottom: interpolateColor(first.bottom, second.bottom, amount),
  };
}

// Astronomical calculations
function getSkyData(date) {
  const sunPosition = SunCalc.getPosition(
    date,
    LATITUDE,
    LONGITUDE
  );

  const moonPosition = SunCalc.getMoonPosition(
    date,
    LATITUDE,
    LONGITUDE
  );

  const sunTimes = SunCalc.getTimes(
    date,
    LATITUDE,
    LONGITUDE
  );

  const sun = getCelestialPosition(
    sunPosition.altitude,
    sunPosition.azimuth
  );

  const moon = getCelestialPosition(
    moonPosition.altitude,
    moonPosition.azimuth
  );

  // Calculate actual solar trajectory
  let sunPath = "";

  if (
    sunTimes.sunrise &&
    sunTimes.sunset &&
    !Number.isNaN(sunTimes.sunrise.getTime()) &&
    !Number.isNaN(sunTimes.sunset.getTime())
  ) {
    const points = [];

    for (let i = 0; i <= 24; i++) {
      const time = new Date(
        sunTimes.sunrise.getTime() +
          (sunTimes.sunset.getTime() -
            sunTimes.sunrise.getTime()) *
            (i / 24)
      );

      const position = SunCalc.getPosition(
        time,
        LATITUDE,
        LONGITUDE
      );

      const point = getCelestialPosition(
        position.altitude,
        position.azimuth
      );

      points.push(`${point.x},${point.y}`);
    }

    sunPath = `M ${points.join(" L ")}`;
  }

  return {
    sun,
    moon,
    sunAltitude: sunPosition.altitude,
    moonAltitude: moonPosition.altitude,
    moonIllumination: SunCalc.getMoonIllumination(date),
    sunrise: sunTimes.sunrise,
    sunset: sunTimes.sunset,
    sunPath,
  };
}

// Local time formatting
function formatTime(date) {
  if (!date || Number.isNaN(date.getTime())) {
    return "--:--";
  }

  function formatClock(date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Amsterdam",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Amsterdam",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function formatClock(date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Amsterdam",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Amsterdam",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function SkyScene() {
  const [sky, setSky] = useState(null);
  const [weather, setWeather] = useState(null);
  const [weatherError, setWeatherError] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update astronomical positions
  useEffect(() => {
    const updateSky = () => {
      setSky(getSkyData(new Date()));
    };

    updateSky();

    const interval = setInterval(updateSky, 10000);

    return () => clearInterval(interval);
  }, []);

  // Update local clock every second
useEffect(() => {
  const interval = setInterval(() => {
    setCurrentTime(new Date());
  }, 1000);

  return () => clearInterval(interval);
}, []);

  // Fetch current weather from Open-Meteo
  useEffect(() => {
    let controller;

    const updateWeather = async () => {
      controller = new AbortController();

      try {
        const current = await getCurrentWeather(
          controller.signal
        );

        setWeather(current);
        setWeatherError(false);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Weather fetch failed:", error);
          setWeatherError(true);
        }
      }
    };

    updateWeather();

    const interval = setInterval(
      updateWeather,
      15 * 60 * 1000
    );

    return () => {
      clearInterval(interval);
      controller?.abort();
    };
  }, []);

  if (!sky) {
    return (
      <div className="w-full aspect-[2/1] rounded-2xl bg-slate-900 animate-pulse" />
    );
  }

// Live weather information
const cloudCover = weather
  ? Math.max(0, Math.min(100, weather.cloud_cover))
  : 0;

const cloudCount = Math.ceil(cloudCover / 15);

const weatherCode = weather?.weather_code ?? -1;

const weatherDescription = weather
  ? getWeatherDescription(weather.weather_code)
  : "Loading weather...";

const precipitation = weather
  ? Math.max(
      0,
      weather.precipitation ?? weather.rain ?? weather.showers ?? 0
    )
  : 0;

const snowIntensity = weather
  ? Math.max(0, weather.snowfall ?? 0)
  : 0;

const isFog = weatherCode === 45 || weatherCode === 48;

const isSnow =
  (weatherCode >= 71 && weatherCode <= 77) ||
  weatherCode === 85 ||
  weatherCode === 86;

const isThunderstorm = weatherCode >= 95;

const isDrizzle = weatherCode >= 51 && weatherCode <= 57;

const isRain =
  (weatherCode >= 61 && weatherCode <= 67) ||
  (weatherCode >= 80 && weatherCode <= 82);

const rainCount = isThunderstorm
  ? 100
  : isDrizzle
    ? Math.max(12, Math.min(35, Math.ceil(precipitation * 20)))
    : Math.max(25, Math.min(100, Math.ceil(precipitation * 35)));

const snowCount = Math.max(
  15,
  Math.min(65, Math.ceil(25 + snowIntensity * 15))
);

  // Sky appearance
  const colors = getSkyColors(sky.sunAltitude);

  const phase = sky.moonIllumination.phase;
  const moonRadius = 19;

  const moonOffset =
    moonRadius * (1 - Math.cos(2 * Math.PI * phase));

  const waxing = phase < 0.5;

  const moonShadowX =
    sky.moon.x +
    (waxing ? -moonOffset : moonOffset);

  const sunVisible = sky.sun.visible;
  const moonVisible = sky.moon.visible;

  const starOpacity =
    Math.max(
      0,
      Math.min(1, (-sky.sunAltitude - 3) / 15)
    ) *
    (1 - cloudCover / 100);

  return (
    <div className="w-full max-w-[800px] overflow-hidden rounded-2xl shadow-xl">

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full h-auto"
        role="img"
        aria-label={`Live sky over Lienden. ${weatherDescription}`}
      >
        <defs>
          {/* Sky gradient */}
          <linearGradient
            id="skyGradient"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor={colors.top} />
            <stop offset="100%" stopColor={colors.bottom} />
          </linearGradient>

          {/* Sun glow */}
          <radialGradient id="sunGlow">
            <stop
              offset="0%"
              stopColor="#fff5c2"
              stopOpacity="0.8"
            />
            <stop
              offset="100%"
              stopColor="#fff5c2"
              stopOpacity="0"
            />
          </radialGradient>

          {/* Lunar phase mask */}
          <mask
            id="moonPhaseMask"
            maskUnits="userSpaceOnUse"
            x={sky.moon.x - moonRadius}
            y={sky.moon.y - moonRadius}
            width={moonRadius * 2}
            height={moonRadius * 2}
          >
            <circle
              cx={sky.moon.x}
              cy={sky.moon.y}
              r={moonRadius}
              fill="white"
            />

            <circle
              cx={moonShadowX}
              cy={sky.moon.y}
              r={moonRadius}
              fill="black"
            />
          </mask>
        </defs>

        {/* Dynamic sky */}
        <rect
          width={WIDTH}
          height={HEIGHT}
          fill="url(#skyGradient)"
        />

        {/* Twinkling stars */}
        <g opacity={starOpacity}>
          {STARS.map((star, i) => (
            <circle
              key={i}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill="#ffffff"
              opacity={star.opacity}
            >
              <animate
                attributeName="opacity"
                values={`${star.opacity * 0.35};${star.opacity};${star.opacity * 0.35}`}
                dur={`${star.duration}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </g>

        {/* Actual solar trajectory */}
        {sky.sunPath && (
          <path
            d={sky.sunPath}
            fill="none"
            stroke="#ffe6a3"
            strokeWidth="1.5"
            strokeDasharray="5 7"
            opacity="0.3"
          />
        )}

        {/* Sun */}
        {sunVisible && (
          <g>
            <circle
              cx={sky.sun.x}
              cy={sky.sun.y}
              r="65"
              fill="url(#sunGlow)"
            />

            <circle
              cx={sky.sun.x}
              cy={sky.sun.y}
              r="23"
              fill="#ffd66b"
            />
          </g>
        )}

        {/* Moon with actual lunar phase */}
        {moonVisible && (
          <g>
            <circle
              cx={sky.moon.x}
              cy={sky.moon.y}
              r="25"
              fill="#f3f0d7"
              opacity="0.08"
            />

            <circle
              cx={sky.moon.x}
              cy={sky.moon.y}
              r={moonRadius}
              fill="#f3f0d7"
              mask="url(#moonPhaseMask)"
            />
          </g>
        )}

        {/* Dynamic weather clouds */}
        {weather && cloudCover > 0 && (
          <g>
            {CLOUDS.slice(0, cloudCount).map(
              (cloud, index) => (
                <g
                  key={index}
                  opacity={0.25 + (cloudCover / 100) * 0.65}
                >
                  <g>
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      from={`${cloud.x} ${cloud.y}`}
                      to={`${cloud.x + 1050} ${cloud.y}`}
                      dur={`${cloud.duration}s`}
                      repeatCount="indefinite"
                    />

                    <g transform={`scale(${cloud.scale})`}>
                      <path
                        d="
                          M -80 35
                          C -95 20 -80 0 -55 0
                          C -50 -35 -5 -45 15 -15
                          C 40 -35 80 -15 80 10
                          C 110 5 125 35 100 45
                          L -65 45 Z
                        "
                        fill={
                          sky.sunAltitude > 0
                            ? "#aebdca"
                            : "#626b83"
                        }
                      />
                    </g>
                  </g>
                </g>
              )
            )}
          </g>
        )}

        {/* Rain */}
{weather && (isRain || isDrizzle || isThunderstorm) && (
  <g>
    {RAIN_DROPS.slice(0, rainCount).map((drop, index) => (
      <line
        key={`rain-${index}`}
        x1={drop.x}
        y1={drop.y}
        x2={drop.x - 3}
        y2={drop.y + drop.length}
        stroke="#c5d9ef"
        strokeWidth={isDrizzle ? 0.8 : 1.3}
        strokeLinecap="round"
        opacity={isDrizzle ? 0.45 : 0.7}
      >
        <animateTransform
          attributeName="transform"
          type="translate"
          from="0 -420"
          to="-35 420"
          dur={`${drop.duration}s`}
          begin={`${drop.delay}s`}
          repeatCount="indefinite"
        />
      </line>
    ))}
  </g>
)}

{/* Snow */}
{weather && isSnow && (
  <g>
    {SNOWFLAKES.slice(0, snowCount).map((flake, index) => (
      <circle
        key={`snow-${index}`}
        cx={flake.x}
        cy={flake.y}
        r={flake.r}
        fill="#ffffff"
        opacity="0.85"
      >
        {/* Falling and drifting sideways */}
        <animateTransform
          attributeName="transform"
          type="translate"
          values={`0 -420;${flake.drift} 0;${flake.drift * 0.4} 420`}
          keyTimes="0;0.5;1"
          dur={`${flake.duration}s`}
          begin={`${flake.delay}s`}
          repeatCount="indefinite"
        />

        {/* Subtle brightness variation */}
        <animate
          attributeName="opacity"
          values="0.45;0.95;0.65;0.45"
          dur={`${flake.duration * 1.3}s`}
          begin={`${flake.delay}s`}
          repeatCount="indefinite"
        />
      </circle>
    ))}
  </g>
)}

{/* Fog */}
{weather && isFog && (
  <g>
    <defs>
      <linearGradient id="fogGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#dce6ed" stopOpacity="0" />
        <stop offset="45%" stopColor="#dce6ed" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#dce6ed" stopOpacity="0" />
      </linearGradient>

      <radialGradient id="fogSoftness">
        <stop offset="0%" stopColor="#e2eaf0" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#e2eaf0" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Broad atmospheric haze */}
    <rect
      x="0"
      y="145"
      width={WIDTH}
      height="195"
      fill="url(#fogGradient)"
      opacity="0.55"
    />

    {/* Moving fog banks */}
    {[0, 1, 2].map((layer) => (
      <g key={`fog-${layer}`}>
        <ellipse
          cx="400"
          cy={245 + layer * 32}
          rx="470"
          ry={42 + layer * 10}
          fill="url(#fogSoftness)"
          opacity={0.65 - layer * 0.1}
        >
          <animateTransform
            attributeName="transform"
            type="translate"
            values="-130 0;130 0;-130 0"
            dur={`${45 + layer * 15}s`}
            repeatCount="indefinite"
          />
        </ellipse>

        <path
          d={`M -100 ${245 + layer * 32}
              Q 150 ${215 + layer * 32} 400 ${245 + layer * 32}
              T 900 ${245 + layer * 32}`}
          fill="none"
          stroke="#e2eaf0"
          strokeWidth={18 + layer * 8}
          strokeLinecap="round"
          opacity={0.12 + layer * 0.04}
        >
          <animate
            attributeName="stroke-width"
            values={`${18 + layer * 8};${25 + layer * 8};${18 + layer * 8}`}
            dur={`${30 + layer * 10}s`}
            repeatCount="indefinite"
          />
        </path>
      </g>
    ))}
  </g>
)}

{/* Thunderstorm lightning */}
{weather && isThunderstorm && (
  <g>
    {/* Lightning illuminates the sky */}
    <rect
      x="0"
      y="0"
      width={WIDTH}
      height={HORIZON}
      fill="#dce8ff"
      opacity="0"
    >
      <animate
        attributeName="opacity"
        values="0;0;0.55;0.08;0;0.3;0;0;0"
        keyTimes="0;0.20;0.22;0.25;0.28;0.31;0.34;0.8;1"
        dur="7s"
        repeatCount="indefinite"
      />
    </rect>

    {/* Main lightning bolt */}
    <path
      d="
        M 565 65
        L 535 125
        L 557 125
        L 520 205
        L 580 115
        L 555 115
        L 585 65
        Z
      "
      fill="#fffde8"
      stroke="#ffffff"
      strokeWidth="2"
      strokeLinejoin="round"
      opacity="0"
    >
      <animate
        attributeName="opacity"
        values="0;0;1;0.15;0;0.75;0;0;0"
        keyTimes="0;0.20;0.22;0.25;0.28;0.31;0.34;0.8;1"
        dur="7s"
        repeatCount="indefinite"
      />
    </path>

    {/* Secondary lightning branch */}
    <path
      d="M 548 122 L 510 155 L 538 150"
      fill="none"
      stroke="#ffffff"
      strokeWidth="3"
      strokeLinecap="round"
      opacity="0"
    >
      <animate
        attributeName="opacity"
        values="0;0;0.9;0;0;0;0;0"
        keyTimes="0;0.20;0.22;0.25;0.4;0.8;0.9;1"
        dur="7s"
        repeatCount="indefinite"
      />
    </path>
  </g>
)}

        {/* Dutch countryside horizon */}
        <path
          d="
            M0 315
            Q100 308 200 315
            Q300 322 400 314
            Q500 307 600 315
            Q700 321 800 312
            L800 400 L0 400 Z
          "
          fill="#203c35"
        />

        {/* Foreground */}
        <path
          d="
            M0 337
            Q180 328 350 339
            Q550 350 800 334
            L800 400 L0 400 Z
          "
          fill="#172d29"
        />

        {/* Location */}
        <text
          x="25"
          y="35"
          fill="white"
          fontSize="16"
          letterSpacing="1"
          opacity="0.9"
        >
          LIENDEN · NETHERLANDS
        </text>
      </svg>

{/* Weather information */}
{weather && (
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-800 text-white px-5 py-3 text-sm">

    <div>
  <div className="text-slate-400 text-xs">DATE & LOCAL TIME</div>
  <div className="font-medium tabular-nums">
    {formatDate(currentTime)}
  </div>
  <div className="font-medium tabular-nums text-slate-300">
    {formatClock(currentTime)}
  </div>
</div>

    <div>
      <div className="text-slate-400 text-xs">TEMPERATURE</div>
      <div className="font-medium">
        {weather.temperature_2m}°C
      </div>
    </div>

    <div>
      <div className="text-slate-400 text-xs">PRESSURE</div>
      <div className="font-medium">
        {weather.surface_pressure != null
          ? `${weather.surface_pressure} hPa`
          : "-- hPa"}
      </div>
    </div>

    <div>
      <div className="text-slate-400 text-xs">CLOUD COVER</div>
      <div className="font-medium">
        {weather.cloud_cover}%
      </div>
    </div>

  </div>
)}


      {/* Sunrise and sunset */}
      <div className="flex justify-between gap-4 bg-slate-900 text-white px-5 py-3 text-sm">
        <span>
          Sunrise {formatTime(sky.sunrise)}
        </span>

        <span>
          Sunset {formatTime(sky.sunset)}
        </span>
      </div>
    </div>
  );
}
