/* ==============================================
   WMO WEATHER CODE MAP
   Maps Open-Meteo WMO codes → label, icon, hero type
============================================== */
const WMO = {
  0:  { label: "Clear sky",           icon: "ti-sun",           type: "sunny"  },
  1:  { label: "Mainly clear",        icon: "ti-sun",           type: "sunny"  },
  2:  { label: "Partly cloudy",       icon: "ti-cloud-sun",     type: "cloudy" },
  3:  { label: "Overcast",            icon: "ti-cloud",         type: "cloudy" },
  45: { label: "Fog",                 icon: "ti-cloud-fog",     type: "cloudy" },
  48: { label: "Icy fog",             icon: "ti-cloud-fog",     type: "cloudy" },
  51: { label: "Light drizzle",       icon: "ti-cloud-drizzle", type: "rainy"  },
  53: { label: "Drizzle",             icon: "ti-cloud-drizzle", type: "rainy"  },
  55: { label: "Heavy drizzle",       icon: "ti-cloud-drizzle", type: "rainy"  },
  61: { label: "Light rain",          icon: "ti-cloud-rain",    type: "rainy"  },
  63: { label: "Rain",                icon: "ti-cloud-rain",    type: "rainy"  },
  65: { label: "Heavy rain",          icon: "ti-cloud-rain",    type: "rainy"  },
  71: { label: "Light snow",          icon: "ti-cloud-snow",    type: "cloudy" },
  73: { label: "Snow",                icon: "ti-snowflake",     type: "cloudy" },
  75: { label: "Heavy snow",          icon: "ti-snowflake",     type: "cloudy" },
  80: { label: "Rain showers",        icon: "ti-cloud-rain",    type: "rainy"  },
  81: { label: "Rain showers",        icon: "ti-cloud-rain",    type: "rainy"  },
  82: { label: "Heavy showers",       icon: "ti-cloud-rain",    type: "rainy"  },
  95: { label: "Thunderstorm",        icon: "ti-cloud-storm",   type: "stormy" },
  96: { label: "Thunderstorm",        icon: "ti-cloud-storm",   type: "stormy" },
  99: { label: "Severe thunderstorm", icon: "ti-cloud-storm",   type: "stormy" },
};

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/* ==============================================
   HELPERS
============================================== */

/**
 * Returns WMO info object for a given code.
 * Falls back to a generic "cloudy" entry if unknown.
 */
function wmo(code) {
  return WMO[code] || { label: "Unknown", icon: "ti-cloud-question", type: "cloudy" };
}

/**
 * Shows an error banner for 4 seconds then auto-hides it.
 * @param {string} msg
 */
function showError(msg) {
  const banner = document.getElementById("errorBanner");
  banner.textContent = msg;
  banner.style.display = "block";
  setTimeout(() => (banner.style.display = "none"), 4000);
}

/* ==============================================
   SKY SVG SCENES
   Draws animated SVG weather art into #skyCanvas
============================================== */

/**
 * Renders the appropriate sky scene for the given weather type.
 * @param {"sunny"|"cloudy"|"rainy"|"stormy"} type
 */
function skyScene(type) {
  const svg = document.getElementById("skyCanvas");

  // Generate random rain/storm drop lines
  const rainDrops = Array.from({ length: 18 }, (_, i) =>
    `<line x1="${80 + i * 30}" y1="${160 + Math.floor(Math.random() * 60)}"
           x2="${73 + i * 30}" y2="${185 + Math.floor(Math.random() * 60)}"/>`
  ).join("");

  const stormDrops = Array.from({ length: 20 }, (_, i) =>
    `<line x1="${60 + i * 28}" y1="${160 + Math.floor(Math.random() * 50)}"
           x2="${53 + i * 28}" y2="${190 + Math.floor(Math.random() * 50)}"/>`
  ).join("");

  const scenes = {
    sunny: `
      <circle cx="560" cy="70" r="52" fill="rgba(255,255,255,0.15)"/>
      <circle cx="560" cy="70" r="38" fill="rgba(255,255,255,0.22)"/>
      <circle cx="560" cy="70" r="24" fill="rgba(255,255,255,0.35)"/>
      <g stroke="rgba(255,255,255,0.18)" stroke-width="2" stroke-linecap="round">
        <line x1="560" y1="18"  x2="560" y2="10"/>
        <line x1="560" y1="122" x2="560" y2="130"/>
        <line x1="508" y1="70"  x2="500" y2="70"/>
        <line x1="612" y1="70"  x2="620" y2="70"/>
        <line x1="523" y1="33"  x2="517" y2="27"/>
        <line x1="597" y1="107" x2="603" y2="113"/>
        <line x1="523" y1="107" x2="517" y2="113"/>
        <line x1="597" y1="33"  x2="603" y2="27"/>
      </g>
      <ellipse cx="140" cy="88" rx="68" ry="22" fill="rgba(255,255,255,0.12)"/>
      <ellipse cx="180" cy="76" rx="44" ry="20" fill="rgba(255,255,255,0.10)"/>
      <ellipse cx="100" cy="78" rx="38" ry="16" fill="rgba(255,255,255,0.08)"/>`,

    cloudy: `
      <ellipse cx="340" cy="100" rx="130" ry="48" fill="rgba(255,255,255,0.14)"/>
      <ellipse cx="380" cy="78"  rx="80"  ry="44" fill="rgba(255,255,255,0.12)"/>
      <ellipse cx="290" cy="82"  rx="66"  ry="36" fill="rgba(255,255,255,0.10)"/>
      <ellipse cx="120" cy="130" rx="90"  ry="32" fill="rgba(255,255,255,0.10)"/>
      <ellipse cx="155" cy="112" rx="56"  ry="30" fill="rgba(255,255,255,0.08)"/>
      <ellipse cx="560" cy="80"  rx="72"  ry="28" fill="rgba(255,255,255,0.10)"/>
      <ellipse cx="595" cy="62"  rx="46"  ry="26" fill="rgba(255,255,255,0.08)"/>`,

    rainy: `
      <ellipse cx="340" cy="80" rx="140" ry="52" fill="rgba(255,255,255,0.12)"/>
      <ellipse cx="360" cy="60" rx="90"  ry="42" fill="rgba(255,255,255,0.10)"/>
      <ellipse cx="280" cy="70" rx="70"  ry="38" fill="rgba(255,255,255,0.08)"/>
      <g stroke="rgba(255,255,255,0.30)" stroke-width="1.5" stroke-linecap="round" opacity="0.7">
        ${rainDrops}
      </g>`,

    stormy: `
      <ellipse cx="340" cy="60" rx="200" ry="55" fill="rgba(0,0,0,0.25)"/>
      <ellipse cx="340" cy="40" rx="130" ry="40" fill="rgba(0,0,0,0.20)"/>
      <polygon points="350,95 335,135 345,135 330,175 360,130 347,130" fill="rgba(255,240,50,0.6)"/>
      <g stroke="rgba(255,255,255,0.20)" stroke-width="1.5" stroke-linecap="round">
        ${stormDrops}
      </g>`,
  };

  svg.innerHTML = scenes[type] || scenes.cloudy;
}

/**
 * Sets hero gradient class and redraws the sky scene.
 * @param {"sunny"|"cloudy"|"rainy"|"stormy"} type
 */
function setHeroType(type) {
  const hero = document.getElementById("hero");
  hero.className = "hero " + (type || "sunny");
  skyScene(type || "sunny");
}

/* ==============================================
   RENDER
   Takes API response data and builds the full UI
============================================== */

/**
 * Renders hero, stats, hourly, and 7-day forecast.
 * @param {object} data   Open-Meteo API response
 * @param {string} cityName  Display city label
 */
function renderWeather(data, cityName) {
  const c    = data.current;
  const h    = data.hourly;
  const d    = data.daily;
  const info = wmo(c.weather_code);

  // ── Hero ──
  document.getElementById("heroLocation").innerHTML =
    `<i class="ti ti-map-pin"></i>${cityName}`;
  document.getElementById("heroTemp").textContent      = Math.round(c.temperature_2m);
  document.getElementById("heroCondition").textContent = info.label;
  document.getElementById("heroFeels").textContent     =
    `Feels like ${Math.round(c.apparent_temperature)}°`;
  document.getElementById("updateTime").textContent    =
    "Updated " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  setHeroType(info.type);

  // ── Hourly cards ──
  const now         = new Date();
  const hourlyTimes = h.time.map(t => new Date(t));
  const startIdx    = hourlyTimes.findIndex(t => t >= now);
  const base        = startIdx >= 0 ? startIdx : 0;

  let hourHTML = "";
  for (let i = base; i < base + 12 && i < h.time.length; i++) {
    const t     = new Date(h.time[i]);
    const hr    = t.getHours();
    const isNow = i === base;
    const hw    = wmo(h.weather_code[i]);
    const label = isNow     ? "Now"
                : hr === 0  ? "12 AM"
                : hr < 12   ? hr + " AM"
                : hr === 12 ? "12 PM"
                :             (hr - 12) + " PM";

    hourHTML += `
      <div class="hour-card${isNow ? " now" : ""}">
        <div class="hour-time">${label}</div>
        <div class="hour-icon"><i class="ti ${hw.icon}"></i></div>
        <div class="hour-temp">${Math.round(h.temperature_2m[i])}°</div>
      </div>`;
  }

  // ── 7-day forecast ──
  const tempRange = d.temperature_2m_max.map((mx, i) => mx - d.temperature_2m_min[i]);
  const maxRange  = Math.max(...tempRange);
  const dirs      = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const windDir   = dirs[Math.round(c.wind_direction_10m / 45) % 8];

  let forecastHTML = "";
  for (let i = 0; i < 7; i++) {
    const dt       = new Date(d.time[i]);
    const dayLabel = i === 0 ? "Today" : i === 1 ? "Tmrw" : DAYS[dt.getDay()];
    const fw       = wmo(d.weather_code[i]);
    const barW     = maxRange > 0 ? Math.round((tempRange[i] / maxRange) * 100) : 50;

    forecastHTML += `
      <div class="forecast-row">
        <div class="forecast-day">${dayLabel}</div>
        <div class="forecast-icon"><i class="ti ${fw.icon}"></i></div>
        <div class="forecast-desc">${fw.label}</div>
        <div class="forecast-bar">
          <div class="forecast-bar-fill" style="width:${barW}%"></div>
        </div>
        <div class="forecast-temps">
          <span class="forecast-hi">${Math.round(d.temperature_2m_max[i])}°</span>
          <span class="forecast-lo">${Math.round(d.temperature_2m_min[i])}°</span>
        </div>
      </div>`;
  }

  // ── Inject dynamic HTML ──
  document.getElementById("mainContent").innerHTML = `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon"><i class="ti ti-droplet"></i></div>
        <div class="stat-label">Humidity</div>
        <div class="stat-value">${Math.round(c.relative_humidity_2m)}<span>%</span></div>
        <div class="stat-sub">${
          c.relative_humidity_2m > 70 ? "Muggy" :
          c.relative_humidity_2m < 30 ? "Dry"   : "Comfortable"
        }</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><i class="ti ti-wind"></i></div>
        <div class="stat-label">Wind</div>
        <div class="stat-value">${Math.round(c.wind_speed_10m)}<span> km/h</span></div>
        <div class="stat-sub">${windDir}</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><i class="ti ti-sun"></i></div>
        <div class="stat-label">UV Index</div>
        <div class="stat-value">${Math.round(c.uv_index)}</div>
        <div class="stat-sub">${
          c.uv_index <= 2 ? "Low"       :
          c.uv_index <= 5 ? "Moderate"  :
          c.uv_index <= 7 ? "High"      : "Very high"
        }</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><i class="ti ti-cloud-rain"></i></div>
        <div class="stat-label">Precipitation</div>
        <div class="stat-value">${c.precipitation.toFixed(1)}<span> mm</span></div>
        <div class="stat-sub">Last hour</div>
      </div>
    </div>

    <div class="hourly-section">
      <div class="section-title">Hourly</div>
      <div class="hourly-scroll">${hourHTML}</div>
    </div>

    <div class="forecast-section">
      <div class="section-title" style="margin-bottom:4px">7-day forecast</div>
      ${forecastHTML}
    </div>`;
}

/* ==============================================
   API CALLS
============================================== */

/**
 * Fetches weather data from Open-Meteo for given coordinates.
 * @param {number} lat
 * @param {number} lon
 * @param {string} cityName
 */
async function fetchWeather(lat, lon, cityName) {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,` +
    `wind_speed_10m,wind_direction_10m,uv_index,precipitation,weather_code` +
    `&hourly=temperature_2m,weather_code` +
    `&daily=temperature_2m_max,temperature_2m_min,weather_code,sunrise,sunset` +
    `&timezone=auto&forecast_days=7`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Weather fetch failed");
  const data = await res.json();
  renderWeather(data, cityName);
}

/**
 * Geocodes a city name to coordinates using Open-Meteo's geocoding API.
 * @param {string} name
 * @returns {Promise<object>} First result with latitude, longitude, name, country_code
 */
async function geoCity(name) {
  const res  = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=en&format=json`
  );
  const data = await res.json();
  if (!data.results?.length) throw new Error("City not found");
  return data.results[0];
}

/* ==============================================
   SEARCH
============================================== */

/**
 * Reads the search input, geocodes the city, and fetches weather.
 */
async function searchCity() {
  const val = document.getElementById("searchInput").value.trim();
  if (!val) return;

  document.getElementById("mainContent").innerHTML =
    `<div class="loading-state"><i class="ti ti-loader"></i> Searching…</div>`;

  try {
    const geo   = await geoCity(val);
    const label = geo.name + (geo.country_code ? ", " + geo.country_code.toUpperCase() : "");
    await fetchWeather(geo.latitude, geo.longitude, label);
    document.getElementById("searchInput").value = "";
  } catch {
    showError("Could not find that city. Try a different name.");
    document.getElementById("mainContent").innerHTML =
      `<div class="loading-state">Search for a city above to see weather.</div>`;
  }
}

/* ==============================================
   EVENT LISTENERS
============================================== */
document.getElementById("searchBtn").addEventListener("click", searchCity);
document.getElementById("searchInput").addEventListener("keydown", e => {
  if (e.key === "Enter") searchCity();
});

/* ==============================================
   INIT — Auto-detect user location on page load
============================================== */
(async () => {
  skyScene("sunny"); // draw default sky while loading

  const fallback = () => fetchWeather(19.0760, 72.8777, "Mumbai, IN");

  if (!navigator.geolocation) {
    await fallback();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async pos => {
      try {
        const { latitude: lat, longitude: lon } = pos.coords;
        // Reverse geocode to get city name
        const geoRes = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
        );
        const geo    = await geoRes.json();
        const city   =
          geo.address?.city    ||
          geo.address?.town    ||
          geo.address?.village ||
          "Your location";
        const cc = (geo.address?.country_code || "").toUpperCase();
        await fetchWeather(lat, lon, city + (cc ? ", " + cc : ""));
      } catch {
        await fallback();
      }
    },
    async () => {
      // User denied location or it timed out
      await fallback();
    }
  );
})();
