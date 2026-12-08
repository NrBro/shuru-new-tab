/*
 * Shuru New Tab 3.0 - Offline Astronomical Prayer Times & Hijri Calendar
 * Pure solar geometry (zero network calls, 100% private & offline).
 * Default method: University of Islamic Sciences, Karachi (18° / 18°) + Hanafi Asr (standard in Bangladesh).
 * Licensed under GNU General Public License v3.0 (GPL-3.0)
 */

(() => {
    "use strict";

    const CFG_KEY = "shuruPrayerConfig";

    const CITIES = {
        dhaka: { en: "Dhaka", bn: "ঢাকা", lat: 23.8103, lng: 90.4125, tz: 6 },
        chattogram: { en: "Chattogram", bn: "চট্টগ্রাম", lat: 22.3569, lng: 91.7832, tz: 6 },
        sylhet: { en: "Sylhet", bn: "সিলেট", lat: 24.8949, lng: 91.8687, tz: 6 },
        rajshahi: { en: "Rajshahi", bn: "রাজশাহী", lat: 24.3745, lng: 88.6042, tz: 6 },
        khulna: { en: "Khulna", bn: "খুলনা", lat: 22.8456, lng: 89.5403, tz: 6 },
        barishal: { en: "Barishal", bn: "বরিশাল", lat: 22.7010, lng: 90.3535, tz: 6 },
        rangpur: { en: "Rangpur", bn: "রংপুর", lat: 25.7439, lng: 89.2752, tz: 6 },
        mymensingh: { en: "Mymensingh", bn: "ময়মনসিংহ", lat: 24.7471, lng: 90.4203, tz: 6 },
        kolkata: { en: "Kolkata", bn: "কলকাতা", lat: 22.5726, lng: 88.3639, tz: 5.5 },
        makkah: { en: "Makkah", bn: "মক্কা", lat: 21.4225, lng: 39.8262, tz: 3 },
        london: { en: "London", bn: "লন্ডন", lat: 51.5072, lng: -0.1276, tz: 0 },
        newyork: { en: "New York", bn: "নিউ ইয়র্ক", lat: 40.7128, lng: -74.0060, tz: -5 }
    };

    const METHODS = {
        karachi: { fajr: 18, isha: 18 },
        mwl: { fajr: 18, isha: 17 },
        isna: { fajr: 15, isha: 15 },
        makkah: { fajr: 18.5, ishaMin: 90 }
    };

    const PRAYER_LABELS = {
        en: { fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha" },
        bn: { fajr: "ফজর", sunrise: "সূর্যোদয়", dhuhr: "যোহর", asr: "আসর", maghrib: "মাগরিব", isha: "ইশা" }
    };

    const HIJRI_MONTHS_BN = [
        "মুহররম", "সফর", "রবিউল আউয়াল", "রবিউস সানি", "জমাদিউল আউয়াল", "জমাদিউস সানি",
        "রজব", "শাবান", "রমজান", "শাওয়াল", "জিলকদ", "জিলহজ"
    ];

    const HIJRI_MONTHS_EN = [
        "Muharram", "Safar", "Rabi' al-Awwal", "Rabi' al-Thani", "Jumada al-Awwal", "Jumada al-Thani",
        "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qi'dah", "Dhu al-Hijjah"
    ];

    const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
    const toBn = v => String(v).replace(/[0-9]/g, d => BN_DIGITS[d]);

    const D2R = Math.PI / 180;
    const R2D = 180 / Math.PI;
    const sin = d => Math.sin(d * D2R);
    const cos = d => Math.cos(d * D2R);
    const tan = d => Math.tan(d * D2R);
    const asin = x => Math.asin(Math.min(1, Math.max(-1, x))) * R2D;
    const acos = x => Math.acos(Math.min(1, Math.max(-1, x))) * R2D;
    const atan2 = (y, x) => Math.atan2(y, x) * R2D;
    const acot = x => Math.atan(1 / x) * R2D;
    const fixAngle = a => ((a % 360) + 360) % 360;
    const fixHour = h => ((h % 24) + 24) % 24;

    function julianDate(year, month, day) {
        if (month <= 2) { year -= 1; month += 12; }
        const A = Math.floor(year / 100);
        const B = 2 - A + Math.floor(A / 4);
        return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
    }

    function sunPosition(jd) {
        const D = jd - 2451545.0;
        const g = fixAngle(357.529 + 0.98560028 * D);
        const q = fixAngle(280.459 + 0.98564736 * D);
        const L = fixAngle(q + 1.915 * sin(g) + 0.020 * sin(2 * g));
        const e = 23.439 - 0.00000036 * D;
        const RA = atan2(cos(e) * sin(L), cos(L)) / 15;
        const eqt = q / 15 - fixHour(RA);
        const decl = asin(sin(e) * sin(L));
        return { decl, eqt };
    }

    function midDay(jd, lng, tz) {
        const { eqt } = sunPosition(jd);
        return fixHour(12 - eqt + tz - lng / 15);
    }

    function sunAngleTime(jd, lat, lng, tz, angle, direction) {
        const { decl } = sunPosition(jd);
        const noon = midDay(jd, lng, tz);
        const num = -sin(angle) - sin(decl) * sin(lat);
        const den = cos(decl) * cos(lat);
        const ratio = num / den;
        if (ratio < -1 || ratio > 1) return NaN;
        const t = acos(ratio) / 15;
        return noon + (direction === "ccw" ? -t : t);
    }

    function asrTime(jd, lat, lng, tz, factor) {
        const { decl } = sunPosition(jd);
        const angle = -acot(factor + tan(Math.abs(lat - decl)));
        return sunAngleTime(jd, lat, lng, tz, angle, "cw");
    }

    function getConfig() {
        try {
            const raw = localStorage.getItem(CFG_KEY);
            if (raw) {
                const c = JSON.parse(raw);
                return {
                    city: CITIES[c.city] ? c.city : "dhaka",
                    method: METHODS[c.method] ? c.method : "karachi",
                    asr: c.asr === "standard" ? "standard" : "hanafi"
                };
            }
        } catch { /* ignore */ }
        return { city: "dhaka", method: "karachi", asr: "hanafi" };
    }

    function setConfig(patch) {
        const next = { ...getConfig(), ...patch };
        try { localStorage.setItem(CFG_KEY, JSON.stringify(next)); } catch { /* ignore */ }
        return next;
    }

    function computeForDate(date = new Date(), cfg = getConfig()) {
        const city = CITIES[cfg.city] || CITIES.dhaka;
        const method = METHODS[cfg.method] || METHODS.karachi;
        // Use the city's standard timezone offset (or browser tz for custom)
        const tz = city.tz;
        const jd = julianDate(date.getFullYear(), date.getMonth() + 1, date.getDate()) - city.lng / (15 * 24);
        const noon = midDay(jd + 0.5, city.lng, tz);
        const sunrise = sunAngleTime(jd + 0.25, city.lat, city.lng, tz, 0.833, "ccw");
        const sunset = sunAngleTime(jd + 0.75, city.lat, city.lng, tz, 0.833, "cw");
        const fajr = sunAngleTime(jd + 0.2, city.lat, city.lng, tz, method.fajr, "ccw");
        const dhuhr = noon + 1 / 60; // slight safety margin after zenith
        const asr = asrTime(jd + 0.65, city.lat, city.lng, tz, cfg.asr === "hanafi" ? 2 : 1);
        const maghrib = sunset + 1 / 60;
        const isha = method.ishaMin
            ? maghrib + method.ishaMin / 60
            : sunAngleTime(jd + 0.85, city.lat, city.lng, tz, method.isha, "cw");

        const toDate = (hours) => {
            if (!Number.isFinite(hours)) return null;
            const totalMin = Math.round(fixHour(hours) * 60);
            const h = Math.floor(totalMin / 60) % 24;
            const m = totalMin % 60;
            return new Date(date.getFullYear(), date.getMonth(), date.getDate(), h, m, 0, 0);
        };

        return {
            city: cfg.city,
            cityObj: city,
            times: {
                fajr: toDate(fajr),
                sunrise: toDate(sunrise),
                dhuhr: toDate(dhuhr),
                asr: toDate(asr),
                maghrib: toDate(maghrib),
                isha: toDate(isha)
            }
        };
    }

    function getNextPrayer(now = new Date(), cfg = getConfig()) {
        const today = computeForDate(now, cfg);
        const order = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
        for (const key of order) {
            const dt = today.times[key];
            if (dt && dt.getTime() > now.getTime()) {
                return { key, time: dt, diffMs: dt.getTime() - now.getTime(), all: today };
            }
        }
        const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        const nextDay = computeForDate(tomorrow, cfg);
        const fajrNext = nextDay.times.fajr;
        return {
            key: "fajr",
            time: fajrNext,
            diffMs: fajrNext ? fajrNext.getTime() - now.getTime() : 0,
            all: today
        };
    }

    function formatTime(date, isBn = false, h12 = true) {
        if (!date) return "--:--";
        let h = date.getHours();
        const m = String(date.getMinutes()).padStart(2, "0");
        let suffix = "";
        if (h12) {
            suffix = h < 12 ? (isBn ? " পূর্বাহ্ণ" : " AM") : (isBn ? " অপরাহ্ণ" : " PM");
            h = h % 12 || 12;
        }
        const str = `${h12 ? h : String(h).padStart(2, "0")}:${m}${suffix}`;
        return isBn ? toBn(str) : str;
    }

    function formatCountdown(ms, isBn = false) {
        const totalMin = Math.max(1, Math.ceil(ms / 60000));
        const h = Math.floor(totalMin / 60);
        const m = totalMin % 60;
        if (isBn) {
            return h > 0 ? `${toBn(h)} ঘণ্টা ${toBn(m)} মি.` : `${toBn(m)} মি.`;
        }
        return h > 0 ? `${h}h ${m}m` : `${m}m`;
    }

    // Hijri calendar date via native Intl islamic-umalqura (zero external libraries)
    function hijriDate(date = new Date(), isBn = false) {
        try {
            const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
                day: "numeric",
                month: "numeric",
                year: "numeric"
            }).formatToParts(date);
            const day = parseInt(parts.find(p => p.type === "day")?.value || "1", 10);
            const monthIdx = Math.max(0, Math.min(11, parseInt(parts.find(p => p.type === "month")?.value || "1", 10) - 1));
            const year = parseInt(parts.find(p => p.type === "year")?.value || "1448", 10);
            if (isBn) {
                return `${toBn(day)} ${HIJRI_MONTHS_BN[monthIdx]} ${toBn(year)} হিজরি`;
            }
            return `${day} ${HIJRI_MONTHS_EN[monthIdx]} ${year} AH`;
        } catch {
            return "";
        }
    }

    window.ShuruPrayer = {
        CITIES,
        METHODS,
        PRAYER_LABELS,
        getConfig,
        setConfig,
        computeForDate,
        getNextPrayer,
        formatTime,
        formatCountdown,
        hijriDate
    };
})();
