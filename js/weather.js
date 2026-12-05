/* Shuru – weather via Open-Meteo (free, no API key needed). */
const WMO = {
  0: ["☀️", "Clear sky"], 1: ["🌤️", "Mainly clear"], 2: ["⛅", "Partly cloudy"],
  3: ["☁️", "Overcast"], 45: ["🌫️", "Foggy"], 48: ["🌫️", "Foggy"],
  51: ["🌦️", "Light drizzle"], 53: ["🌦️", "Drizzle"], 55: ["🌦️", "Drizzle"],
  56: ["🌧️", "Freezing drizzle"], 57: ["🌧️", "Freezing drizzle"],
  61: ["🌧️", "Light rain"], 63: ["🌧️", "Rain"], 65: ["🌧️", "Heavy rain"],
  66: ["🌧️", "Freezing rain"], 67: ["🌧️", "Freezing rain"],
  71: ["🌨️", "Light snow"], 73: ["🌨️", "Snow"], 75: ["🌨️", "Heavy snow"],
  77: ["🌨️", "Snow grains"], 80: ["🌧️", "Rain showers"], 81: ["🌧️", "Rain showers"],
  82: ["🌧️", "Heavy showers"], 85: ["🌨️", "Snow showers"], 86: ["🌨️", "Snow showers"],
  95: ["⛈️", "Thunderstorm"], 96: ["⛈️", "Storm with hail"], 99: ["⛈️", "Storm with hail"]
};

const WMO_BN = {
  0: "পরিষ্কার আকাশ", 1: "প্রায় পরিষ্কার", 2: "আংশিক মেঘলা",
  3: "মেঘলা", 45: "কুয়াশা", 48: "কুয়াশা",
  51: "হালকা গুঁড়ি বৃষ্টি", 53: "গুঁড়ি বৃষ্টি", 55: "গুঁড়ি বৃষ্টি",
  61: "হালকা বৃষ্টি", 63: "বৃষ্টি", 65: "ভারী বৃষ্টি",
  71: "হালকা তুষার", 73: "তুষার", 75: "ভারী তুষার",
  80: "বৃষ্টির ঝাপটা", 81: "বৃষ্টির ঝাপটা", 82: "ভারী ঝাপটা",
  95: "বজ্রঝড়", 96: "শিলাসহ ঝড়", 99: "শিলাসহ ঝড়"
};

async function fetchWeather(city, unit, lat, lon) {
  const iconEl = document.getElementById("weatherIcon");
  const tempEl = document.getElementById("weatherTemp");
  const cityEl = document.getElementById("weatherCity");
  const descEl = document.getElementById("weatherDesc");
  try {
    if (lat == null || lon == null) {
      const g = await fetch(
        "https://geocoding-api.open-meteo.com/v1/search?name=" +
        encodeURIComponent(city) + "&count=1"
      ).then(r => r.json());
      if (!g.results || !g.results.length) throw new Error("city not found");
      lat = g.results[0].latitude; lon = g.results[0].longitude;
      city = g.results[0].name;
    }
    const f = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=" + lat +
      "&longitude=" + lon +
      "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code" +
      "&daily=temperature_2m_max,temperature_2m_min&timezone=auto"
    ).then(r => r.json());
    const c = f.current;
    let temp = c.temperature_2m;
    if (unit === "f") temp = temp * 9 / 5 + 32;
    const [icon, enLabel] = WMO[c.weather_code] || ["⛅", ""];
    const label = (typeof LANG !== "undefined" && LANG === "bn" && WMO_BN[c.weather_code])
      ? WMO_BN[c.weather_code] : enLabel;
    iconEl.textContent = icon;
    tempEl.textContent = Math.round(temp) + "°" + (unit === "f" ? "F" : "C");
    cityEl.textContent = city;
    const hi = f.daily.temperature_2m_max[0], lo = f.daily.temperature_2m_min[0];
    const conv = v => unit === "f" ? Math.round(v * 9 / 5 + 32) : Math.round(v);
    descEl.textContent = label + " · " + conv(hi) + "° / " + conv(lo) + "°";
    const feels = unit === "f" ? Math.round(c.apparent_temperature * 9 / 5 + 32) : Math.round(c.apparent_temperature);
    const feelsEl = document.getElementById("weatherFeels");
    const hiLoEl = document.getElementById("weatherHiLo");
    const humValEl = document.getElementById("weatherHumVal");
    const humBarEl = document.getElementById("weatherHumBar");
    if (feelsEl) feelsEl.textContent = (typeof t === "function" ? t("feelsLike") : "Feels") + " " + feels + "°";
    if (hiLoEl) hiLoEl.textContent = "↑ " + conv(hi) + "°  ↓ " + conv(lo) + "°";
    if (humValEl) humValEl.textContent = c.relative_humidity_2m + "%";
    if (humBarEl) humBarEl.style.width = c.relative_humidity_2m + "%";
    document.getElementById("weatherCard").title =
      (typeof t === "function" ? t("feelsLike") : "Feels") + " " + feels + "° · " +
      (typeof t === "function" ? t("humidity") : "Humidity") + " " + c.relative_humidity_2m + "%";
    return { city, lat, lon };
  } catch (e) {
    iconEl.textContent = "⛅";
    tempEl.textContent = "--°";
    cityEl.textContent = city || "—";
    descEl.textContent = t("weatherFail");
    const humBarEl = document.getElementById("weatherHumBar");
    if (humBarEl) humBarEl.style.width = "0%";
    return null;
  }
}
