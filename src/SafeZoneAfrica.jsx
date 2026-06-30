import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Waves, LayoutDashboard, MapPin, FileWarning, GraduationCap, Users,
  ShieldCheck, Heart, Search, Bell, Sun, Moon, Menu, X, ChevronRight,
  ArrowUp, Phone, Siren, Plus, Settings, User, LogOut, CheckCircle2,
  CloudRain, Droplets, TriangleAlert, Activity, TrendingUp, Camera,
  ChevronLeft, Check, Inbox, Command, MessageCircle, Send, Award,
  ArrowRight, Building2, Sparkles, Navigation, Layers, Filter,
  Flame, Wind, Thermometer, LocateFixed, Stethoscope, RefreshCw,
  Gauge, ShieldAlert, CloudLightning, CloudSun, Crosshair,
  Home as HomeIcon, PhoneCall,
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  Tooltip, CartesianGrid,
} from "recharts";

/* ============================================================
   SafeZone Africa — premium redesign
   Single-file design system + flagship surfaces.
   Theming via CSS variables; motion via CSS (reduced-motion safe).
   ============================================================ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

.fg-root {
  --primary:#0F4C81; --primary-600:#0d4473; --secondary:#1E88E5;
  --accent:#00C853; --accent-ink:#00803a; --warning:#FFC107;
  --danger:#E53935; --danger-600:#cf302c;
  --bg:#F8FAFC; --card:#FFFFFF; --elev:#FFFFFF;
  --ink:#111827; --ink-2:#6B7280; --border:#E5E7EB;
  --ring:rgba(30,136,229,.35); --shadow:0 1px 2px rgba(16,24,40,.05),0 12px 28px -12px rgba(16,24,40,.12);
  --shadow-lg:0 1px 2px rgba(16,24,40,.06),0 24px 48px -16px rgba(16,24,40,.20);
  --glass:rgba(255,255,255,.72); --glass-brd:rgba(255,255,255,.6);
  font-family:'Inter',system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  color:var(--ink); background:var(--bg);
  -webkit-font-smoothing:antialiased; min-height:100vh;
  overflow-x:clip; max-width:100%;
}
html,body{overflow-x:clip;max-width:100%}
.fg-root.dark {
  --primary:#2f6fb0; --primary-600:#3b7cc0; --secondary:#3b95ec;
  --accent:#1ed47f; --accent-ink:#3ee396; --warning:#facc15;
  --danger:#f05252; --danger-600:#e23c3c;
  --bg:#0F172A; --card:#1E293B; --elev:#1E293B;
  --ink:#F1F5F9; --ink-2:#94A3B8; --border:#334155;
  --ring:rgba(59,149,236,.45); --shadow:0 1px 2px rgba(0,0,0,.4),0 14px 30px -12px rgba(0,0,0,.6);
  --shadow-lg:0 1px 2px rgba(0,0,0,.5),0 28px 56px -18px rgba(0,0,0,.7);
  --glass:rgba(30,41,59,.66); --glass-brd:rgba(148,163,184,.16);
}
.fg-root *{box-sizing:border-box;margin:0;padding:0}
.fg-root button{font-family:inherit;cursor:pointer}
.fg-root a{color:inherit;text-decoration:none}

/* type scale */
.t-hero{font-size:clamp(34px,6vw,48px);line-height:1.05;font-weight:800;letter-spacing:-.02em}
.t-page{font-size:clamp(26px,4vw,36px);line-height:1.12;font-weight:800;letter-spacing:-.02em}
.t-sec{font-size:clamp(22px,3vw,28px);line-height:1.18;font-weight:700;letter-spacing:-.01em}
.t-card{font-size:22px;line-height:1.25;font-weight:700;letter-spacing:-.01em}
.t-body{font-size:16px;line-height:1.6}
.t-sm{font-size:14px;line-height:1.55}
.t-xs{font-size:12px;line-height:1.4;letter-spacing:.02em}
.muted{color:var(--ink-2)}

/* layout */
.wrap{max-width:1200px;margin:0 auto;padding:0 24px;width:100%}
.grid{display:grid;gap:24px}
.grid>*{min-width:0}
.card{min-width:0}
/* responsive two-column layouts (collapse on mobile) */
.cols-hero{display:grid;gap:24px;grid-template-columns:1.1fr .9fr}
.cols-main{display:grid;gap:24px;grid-template-columns:1.4fr .9fr}
.cols-side{display:grid;gap:24px;grid-template-columns:300px minmax(0,1fr)}
.cols-2{display:grid;gap:24px;grid-template-columns:1fr 1fr}
.cols-footer{display:grid;gap:32px;grid-template-columns:1.6fr 1fr 1fr 1fr}
.flex{display:flex}.items-center{align-items:center}.justify-between{justify-content:space-between}
.gap-8{gap:8px}.gap-12{gap:12px}.gap-16{gap:16px}.gap-24{gap:24px}
.mt-8{margin-top:8px}.mt-16{margin-top:16px}.mt-24{margin-top:24px}.mt-40{margin-top:40px}

/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;
  font-size:15px;font-weight:600;padding:11px 18px;border-radius:12px;border:1px solid transparent;
  transition:transform .12s ease,box-shadow .2s ease,background .2s ease,border-color .2s ease;white-space:nowrap}
.btn:focus-visible{outline:none;box-shadow:0 0 0 4px var(--ring)}
.btn:active{transform:translateY(1px) scale(.99)}
.btn[disabled]{opacity:.5;pointer-events:none}
.btn-primary{background:var(--primary);color:#fff;box-shadow:var(--shadow)}
.btn-primary:hover{background:var(--primary-600);box-shadow:var(--shadow-lg);transform:translateY(-1px)}
.btn-secondary{background:transparent;color:var(--primary);border-color:var(--border)}
.fg-root.dark .btn-secondary{color:var(--ink)}
.btn-secondary:hover{border-color:var(--secondary);background:color-mix(in srgb,var(--secondary) 8%,transparent)}
.btn-danger{background:var(--danger);color:#fff;box-shadow:var(--shadow)}
.btn-danger:hover{background:var(--danger-600);transform:translateY(-1px);box-shadow:var(--shadow-lg)}
.btn-ghost{background:transparent;color:var(--ink-2)}
.btn-ghost:hover{background:color-mix(in srgb,var(--ink-2) 12%,transparent);color:var(--ink)}
.btn-sm{padding:8px 13px;font-size:14px;border-radius:10px}
.btn-lg{padding:14px 24px;font-size:16px;border-radius:14px}

/* cards */
.card{background:var(--card);border:1px solid var(--border);border-radius:20px;
  box-shadow:var(--shadow);transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
.card-pad{padding:24px}
.card-hover:hover{transform:translateY(-4px);box-shadow:var(--shadow-lg);border-color:color-mix(in srgb,var(--secondary) 40%,var(--border))}
.glass{background:var(--glass);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid var(--glass-brd)}

/* badges & chips */
.badge{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;
  padding:4px 10px;border-radius:999px;letter-spacing:.01em}
.badge-accent{background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent-ink)}
.fg-root.dark .badge-accent{color:var(--accent)}
.badge-warn{background:color-mix(in srgb,var(--warning) 22%,transparent);color:#92660a}
.fg-root.dark .badge-warn{color:var(--warning)}
.badge-danger{background:color-mix(in srgb,var(--danger) 16%,transparent);color:var(--danger)}
.badge-blue{background:color-mix(in srgb,var(--secondary) 14%,transparent);color:var(--secondary)}
.badge-muted{background:color-mix(in srgb,var(--ink-2) 14%,transparent);color:var(--ink-2)}

/* inputs */
.input{width:100%;background:var(--bg);border:1px solid var(--border);border-radius:12px;
  padding:11px 14px;font-size:15px;color:var(--ink);font-family:inherit;transition:border-color .15s,box-shadow .15s}
.fg-root.dark .input{background:#0f172a}
.input:focus{outline:none;border-color:var(--secondary);box-shadow:0 0 0 4px var(--ring)}
.input::placeholder{color:var(--ink-2)}
.label{display:block;font-size:14px;font-weight:600;margin-bottom:8px}

/* nav */
.nav{position:sticky;top:0;z-index:50;transition:background .25s ease,box-shadow .25s ease,border-color .25s}
.nav.solid{background:var(--glass);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  border-bottom:1px solid var(--border);box-shadow:0 6px 24px -18px rgba(0,0,0,.4)}
.navlink{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:10px;
  font-size:14px;font-weight:600;color:var(--ink-2);position:relative;transition:color .15s,background .15s}
.navlink:hover{color:var(--ink);background:color-mix(in srgb,var(--ink-2) 10%,transparent)}
.navlink.on{color:var(--primary);background:color-mix(in srgb,var(--secondary) 12%,transparent)}
.fg-root.dark .navlink.on{color:var(--ink)}
.brand-badge{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;
  background:linear-gradient(135deg,var(--primary),var(--secondary));color:#fff;box-shadow:var(--shadow)}

/* hero water signature */
.hero{position:relative;overflow:hidden;border-radius:28px;
  background:linear-gradient(160deg,var(--primary) 0%,#0c3a64 55%,#08294a 100%);color:#eaf2fb}
.fg-root.dark .hero{background:linear-gradient(160deg,#13335a,#0b2138)}
.hero-wave{position:absolute;left:0;right:0;bottom:-2px;height:72px;opacity:.4;z-index:1;pointer-events:none}
.hero-wave path{animation:tide 9s ease-in-out infinite}
.gauge{height:8px;border-radius:999px;background:color-mix(in srgb,var(--ink-2) 22%,transparent);overflow:hidden}
.gauge > span{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--accent),var(--warning),var(--danger))}

/* stat tile */
.stat{display:flex;flex-direction:column;gap:6px}
.stat .n{font-size:30px;font-weight:800;letter-spacing:-.02em}

/* dashboard: command-center hero */
.dash-hero{padding:28px;display:grid;grid-template-columns:auto 1fr auto;gap:28px;align-items:center;
  background:linear-gradient(135deg,color-mix(in srgb,var(--primary) 7%,var(--card)),var(--card))}
.dash-hero-mid{min-width:0}
.dash-hero-stats{display:flex;flex-wrap:wrap;gap:18px}
.dash-hero-actions{display:flex;flex-direction:column;gap:10px;min-width:190px}

/* dashboard: KPI tiles */
.dash-kpi{display:flex;align-items:flex-start;gap:16px}
.dash-kpi-icon{padding:11px;border-radius:13px;flex-shrink:0}
.dash-kpi-body{flex:1;min-width:0}

/* dashboard: report rows */
.dash-reports{display:flex;flex-direction:column;gap:10px}
.dash-report-row{display:flex;align-items:center;gap:14px;width:100%;text-align:left;
  background:var(--bg);border:1px solid var(--border);border-left:3px solid var(--border);
  border-radius:14px;padding:14px 16px;transition:transform .15s ease,box-shadow .15s ease,border-color .15s ease}
.dash-report-row:hover{transform:translateX(2px);box-shadow:var(--shadow);border-color:color-mix(in srgb,var(--secondary) 30%,var(--border))}
.dash-report-main{flex:1;min-width:0}

@media (max-width:760px){
  .dash-hero{grid-template-columns:1fr;text-align:center;padding:24px}
  .dash-hero-dial{justify-self:center}
  .dash-hero-mid{order:1}
  .dash-hero-stats{justify-content:center}
  .dash-hero-actions{order:2;width:100%}
}

/* skeleton */
.sk{position:relative;overflow:hidden;background:color-mix(in srgb,var(--ink-2) 14%,transparent);border-radius:10px}
.sk::after{content:"";position:absolute;inset:0;transform:translateX(-100%);
  background:linear-gradient(90deg,transparent,color-mix(in srgb,#fff 35%,transparent),transparent);
  animation:shimmer 1.4s infinite}
.fg-root.dark .sk::after{background:linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent)}

/* dropdown / popover */
.pop{position:absolute;background:var(--elev);border:1px solid var(--border);border-radius:16px;
  box-shadow:var(--shadow-lg);z-index:60;animation:pop .16s ease}
.menu-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;font-size:14px;
  font-weight:500;color:var(--ink);transition:background .12s;width:100%;text-align:left;background:none;border:none}
.menu-item:hover{background:color-mix(in srgb,var(--ink-2) 10%,transparent)}

/* fab */
.fab{position:fixed;right:20px;bottom:20px;z-index:55}
.fab-main{width:60px;height:60px;border-radius:20px;background:var(--danger);color:#fff;border:none;
  display:grid;place-items:center;box-shadow:0 12px 30px -8px rgba(229,57,53,.6);transition:transform .2s}
.fab-main:hover{transform:scale(1.06)}
.fab-main.open{transform:rotate(45deg)}
.fab-action{display:flex;align-items:center;gap:10px;justify-content:flex-end;animation:fadeUp .2s ease backwards}
.fab-pill{background:var(--elev);border:1px solid var(--border);box-shadow:var(--shadow);
  padding:9px 13px;border-radius:12px;font-size:13px;font-weight:600;display:flex;align-items:center;gap:8px}

/* toast */
.toast{display:flex;align-items:center;gap:12px;background:var(--elev);border:1px solid var(--border);
  border-left:4px solid var(--accent);border-radius:14px;padding:12px 14px;box-shadow:var(--shadow-lg);
  min-width:280px;animation:slideIn .25s ease}
.toast.err{border-left-color:var(--danger)}.toast.warn{border-left-color:var(--warning)}

/* scroll bar + backtop */
.scrollbar{position:fixed;top:0;left:0;height:3px;z-index:70;
  background:linear-gradient(90deg,var(--secondary),var(--accent));transition:width .08s linear}
.backtop{position:fixed;right:20px;bottom:92px;z-index:54;width:44px;height:44px;border-radius:12px;
  background:var(--elev);border:1px solid var(--border);box-shadow:var(--shadow);display:grid;place-items:center;
  color:var(--ink);animation:fadeUp .25s ease}

/* modal */
.overlay{position:fixed;inset:0;z-index:80;background:rgba(15,23,42,.5);backdrop-filter:blur(4px);
  display:flex;align-items:flex-start;justify-content:center;padding:14vh 16px 16px;animation:fadeIn .15s ease}
.modal{width:100%;max-width:600px;background:var(--elev);border:1px solid var(--border);border-radius:20px;
  box-shadow:var(--shadow-lg);overflow:hidden;animation:pop .2s ease}

/* progress steps */
.steps{display:flex;align-items:center;gap:8px}
.dot{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:700;
  border:2px solid var(--border);color:var(--ink-2);background:var(--card);flex-shrink:0;transition:.2s}
.dot.on{background:var(--primary);border-color:var(--primary);color:#fff}
.dot.done{background:var(--accent);border-color:var(--accent);color:#fff}
.bar{flex:1;height:2px;background:var(--border);transition:.3s}
.bar.fill{background:var(--accent)}

/* success check */
.ring{width:88px;height:88px;border-radius:50%;display:grid;place-items:center;
  background:color-mix(in srgb,var(--accent) 16%,transparent);animation:pop .35s ease}
.check{stroke:var(--accent);stroke-width:3;fill:none;stroke-dasharray:48;stroke-dashoffset:48;
  animation:draw .5s .15s ease forwards}

/* reveal on view */
.reveal{opacity:0;transform:translateY(18px);transition:opacity .6s ease,transform .6s ease}
.reveal.in{opacity:1;transform:none}

@keyframes tide{0%,100%{transform:translateX(0)}50%{transform:translateX(-24px)}}
@keyframes shimmer{100%{transform:translateX(100%)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes pop{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}
@keyframes slideIn{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none}}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes spin{to{transform:rotate(360deg)}}
.spin{animation:spin 1s linear infinite}

/* bottom tab bar (mobile "lower dashboard") */
.bottomnav{position:fixed;left:0;right:0;bottom:0;z-index:60;display:none;
  background:var(--glass);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  border-top:1px solid var(--border);padding:8px 6px calc(8px + env(safe-area-inset-bottom,0px))}
.bn-inner{display:flex;align-items:flex-end;justify-content:space-around;max-width:560px;margin:0 auto}
.bn-item{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;font-weight:600;
  color:var(--ink-2);background:none;border:none;padding:6px 8px;border-radius:12px;flex:1;transition:color .15s}
.bn-item.on{color:var(--primary)}
.fg-root.dark .bn-item.on{color:var(--secondary)}
.bn-sos{flex:0 0 auto;transform:translateY(-16px)}
.bn-sos .knob{width:58px;height:58px;border-radius:19px;background:var(--danger);color:#fff;display:grid;
  place-items:center;box-shadow:0 12px 26px -6px rgba(229,57,53,.6);border:4px solid var(--card)}
.bn-sos .knob:active{transform:scale(.95)}

/* bottom sheet */
.sheet-overlay{position:fixed;inset:0;z-index:84;background:rgba(15,23,42,.5);backdrop-filter:blur(3px);animation:fadeIn .15s ease}
.sheet{position:fixed;left:0;right:0;bottom:0;z-index:85;background:var(--elev);
  border-top-left-radius:24px;border-top-right-radius:24px;border:1px solid var(--border);
  box-shadow:var(--shadow-lg);padding:10px 18px calc(20px + env(safe-area-inset-bottom,0px));animation:sheetUp .28s cubic-bezier(.2,.8,.2,1)}
.sheet-grip{width:40px;height:4px;border-radius:999px;background:var(--border);margin:6px auto 14px}
@keyframes sheetUp{from{transform:translateY(100%)}to{transform:none}}

/* leaflet container */
.leaflet-wrap{height:clamp(360px,58vh,560px);width:100%}
.leaflet-container{font-family:inherit}

@media (prefers-reduced-motion: reduce){
  .fg-root *,.fg-root *::after{animation:none!important;transition:none!important}
  .reveal{opacity:1;transform:none}
}
@media (max-width:980px){
  .cols-main,.cols-side{grid-template-columns:1fr}
}
@media (max-width:860px){
  .wrap{padding:0 18px}
  .hide-mobile{display:none!important}
  .cols-hero,.cols-2,.cols-footer{grid-template-columns:1fr}
  .bottomnav{display:block}
  .has-bottomnav{padding-bottom:86px}
  .fab{display:none}
  .chatbtn{bottom:100px!important}
  .backtop{bottom:164px!important}
}
@media (max-width:560px){
  .cols-footer{grid-template-columns:1fr 1fr}
}
`;

/* ---------------- small primitives ---------------- */
const Btn = ({ variant = "primary", size, className = "", children, ...p }) => (
  <button className={`btn btn-${variant} ${size ? "btn-" + size : ""} ${className}`} {...p}>{children}</button>
);
const Badge = ({ tone = "muted", children }) => <span className={`badge badge-${tone}`}>{children}</span>;
const Sk = ({ w = "100%", h = 14, r = 10, style }) => (
  <div className="sk" style={{ width: w, height: h, borderRadius: r, ...style }} />
);

function Reveal({ children, delay = 0, style }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${seen ? "in" : ""}`} style={{ transitionDelay: `${delay}ms`, ...style }}>{children}</div>;
}

/* ---------------- data ---------------- */
const NAV = [
  ["home", "Home", Waves], ["nearme", "Near Me", LocateFixed],
  ["dashboard", "Dashboard", LayoutDashboard],
  ["map", "Risk Map", MapPin], ["updates", "Updates", Bell],
  ["report", "Report", FileWarning],
  ["academy", "Academy", GraduationCap], ["community", "Community", Users],
  ["family", "Family Safety", ShieldCheck], ["donate", "Donate", Heart],
];

/* WMO weather-code → label + icon */
const WMO = {
  0: ["Clear sky", CloudSun], 1: ["Mainly clear", CloudSun], 2: ["Partly cloudy", CloudSun],
  3: ["Overcast", CloudRain], 45: ["Fog", CloudRain], 48: ["Rime fog", CloudRain],
  51: ["Light drizzle", CloudRain], 53: ["Drizzle", CloudRain], 55: ["Dense drizzle", CloudRain],
  61: ["Light rain", CloudRain], 63: ["Rain", CloudRain], 65: ["Heavy rain", CloudRain],
  71: ["Light snow", CloudRain], 73: ["Snow", CloudRain], 75: ["Heavy snow", CloudRain],
  80: ["Rain showers", CloudRain], 81: ["Showers", CloudRain], 82: ["Violent showers", CloudLightning],
  95: ["Thunderstorm", CloudLightning], 96: ["Storm + hail", CloudLightning], 99: ["Severe storm", CloudLightning],
};
const wmo = (c) => WMO[c] || ["—", CloudSun];
const SAMPLE = { lat: 5.5600, lng: -0.2050, place: "Accra, Ghana" }; // fallback when location is unavailable

/* Hazard-specific actions, ordered most-urgent first. Surfaced by the live action plan. */
const PLAYBOOK = {
  flood: [
    "Move to higher ground now — avoid basements and ground floors",
    "Switch off electricity at the mains if water is entering",
    "Never walk or drive through moving water — 15 cm can sweep you off your feet",
    "Take your go-bag: ID, water, phone, power bank, medicines",
  ],
  weather: [
    "Stay indoors, away from windows and external doors",
    "Unplug sensitive electronics; avoid using wired devices",
    "Keep clear of trees, poles and flooded roads",
    "Charge your phone and keep alerts switched on",
  ],
  fire: [
    "Identify two escape routes leading away from the fire",
    "Close windows, doors and vents to slow smoke",
    "Cover nose and mouth with a damp cloth or N95 in smoke",
    "Leave early — do not wait for a final evacuation order",
  ],
  outbreak: [
    "Drink only boiled or treated water",
    "Wash hands with soap often, especially before eating",
    "Seek care early for fever, diarrhoea or vomiting",
    "Follow local health-authority advisories",
  ],
};

/* Build a 4-hazard assessment from live weather. Honest about what's live vs modeled. */
function deriveHazards(cur, daily) {
  const rainSum = daily?.precipitation_sum?.[0] ?? 0;
  const tmax = daily?.temperature_2m_max?.[0] ?? cur?.temperature_2m ?? 28;
  const rh = cur?.relative_humidity_2m ?? 60;
  const wind = cur?.wind_speed_10m ?? 8;
  const code = cur?.weather_code ?? 0;
  const lvl = (n) => ["Low", "Watch", "Elevated", "High"][n];
  const tone = (n) => ["accent", "accent", "warn", "danger"][n];

  // Flood — from rainfall (live)
  let f = rainSum > 60 ? 3 : rainSum > 30 ? 2 : rainSum > 8 ? 1 : 0;
  // Severe weather — from weather code + wind (live)
  let s = code >= 95 ? 3 : code >= 80 || wind > 45 ? 2 : wind > 25 || code >= 61 ? 1 : 0;
  // Wildfire — fire-weather heuristic from heat + dryness + wind (modeled)
  let fire = (tmax > 34 ? 1 : 0) + (rh < 30 ? 1 : 0) + (wind > 22 ? 1 : 0);
  // Outbreak — no weather basis; needs a real health feed
  return [
    { key: "flood", label: "Flood", icon: Droplets, level: f, tone: tone(f), status: `${lvl(f)} · ${Math.round(rainSum)}mm forecast (24h)`, kind: "live" },
    { key: "weather", label: "Severe weather", icon: CloudLightning, level: s, tone: tone(s), status: `${lvl(s)} · ${wmo(code)[0]}, wind ${Math.round(wind)} km/h`, kind: "live" },
    { key: "fire", label: "Wildfire", icon: Flame, level: fire, tone: tone(fire), status: `${lvl(fire)} · ${Math.round(tmax)}°C, ${Math.round(rh)}% humidity`, kind: "modeled" },
    { key: "outbreak", label: "Disease outbreak", icon: Stethoscope, level: 1, tone: "warn", status: "Watch · cholera advisory active in region", kind: "feed" },
  ];
}

/* Geolocation hook — tries native Capacitor GPS, then browser, then sample area.
   Pulls live weather from Open-Meteo (keyless, CORS) and reverse-geocodes the place. */
function useGeo() {
  const [g, setG] = useState({ status: "idle", lat: null, lng: null, place: null, cur: null, daily: null, hazards: [], sample: true, when: null });

  const load = useCallback(async (lat, lng, sample) => {
    setG((s) => ({ ...s, status: "loading" }));
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}` +
        `&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m` +
        `&daily=precipitation_sum,temperature_2m_max&timezone=auto&forecast_days=1`;
      const r = await fetch(url);
      if (!r.ok) throw new Error("weather");
      const j = await r.json();
      let place = sample ? SAMPLE.place : `${lat.toFixed(2)}, ${lng.toFixed(2)}`;
      if (!sample) {
        try {
          const gr = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`);
          if (gr.ok) { const gj = await gr.json(); place = [gj.locality || gj.city, gj.countryName].filter(Boolean).join(", ") || place; }
        } catch { /* keep coords */ }
      }
      setG({ status: "ready", lat, lng, place, cur: j.current, daily: j.daily, hazards: deriveHazards(j.current, j.daily), sample: !!sample, when: new Date() });
    } catch {
      // network/API blocked — show modeled sample so screens are never empty
      const cur = { temperature_2m: 29, relative_humidity_2m: 82, precipitation: 4.2, weather_code: 80, wind_speed_10m: 18 };
      const daily = { precipitation_sum: [72], temperature_2m_max: [31] };
      setG({ status: "ready", lat: SAMPLE.lat, lng: SAMPLE.lng, place: SAMPLE.place, cur, daily, hazards: deriveHazards(cur, daily), sample: true, when: new Date(), offline: true });
    }
  }, []);

  const locate = useCallback(async () => {
    setG((s) => ({ ...s, status: "locating" }));
    // 1) native GPS when wrapped in Capacitor
    try {
      const cap = typeof window !== "undefined" && window.Capacitor;
      if (cap?.Plugins?.Geolocation) {
        const pos = await cap.Plugins.Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 8000 });
        return load(pos.coords.latitude, pos.coords.longitude, false);
      }
    } catch { /* fall through */ }
    // 2) browser geolocation
    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (p) => load(p.coords.latitude, p.coords.longitude, false),
        () => load(SAMPLE.lat, SAMPLE.lng, true),     // denied/blocked → sample
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
      );
    } else {
      load(SAMPLE.lat, SAMPLE.lng, true);             // unsupported (e.g. sandbox) → sample
    }
  }, [load]);

  // preload sample so dashboards aren't empty before the user opts in
  useEffect(() => { load(SAMPLE.lat, SAMPLE.lng, true); }, [load]);

  return { ...g, locate };
}

const rainData = [
  { d: "Mon", mm: 12, level: 1.1 }, { d: "Tue", mm: 28, level: 1.6 },
  { d: "Wed", mm: 64, level: 2.4 }, { d: "Thu", mm: 41, level: 2.1 },
  { d: "Fri", mm: 88, level: 3.2 }, { d: "Sat", mm: 110, level: 3.8 },
  { d: "Sun", mm: 73, level: 3.1 },
];
const regionReports = [
  { r: "Accra", v: 42 }, { r: "Kumasi", v: 31 }, { r: "Tamale", v: 18 },
  { r: "Takoradi", v: 26 }, { r: "Ho", v: 12 },
];

/* ============================================================
   APP
   ============================================================ */
export default function App() {
  const [dark, setDark] = useState(false);
  const [view, setView] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [fabOpen, setFabOpen] = useState(false);
  const [sosOpen, setSosOpen] = useState(false);
  const geo = useGeo();
  const callEmergency = useCallback(() => { try { window.location.href = "tel:112"; } catch {} }, []);
  const [toasts, setToasts] = useState([]);
  const [notifs, setNotifs] = useState([
    { id: 1, icon: TriangleAlert, tone: "warn", title: "Rising water level — Odaw River", time: "8 min ago", unread: true },
    { id: 2, icon: CloudRain, tone: "blue", title: "Heavy rainfall forecast for Greater Accra", time: "1 hr ago", unread: true },
    { id: 3, icon: CheckCircle2, tone: "accent", title: "Your report in Adabraka was verified", time: "3 hr ago", unread: false },
  ]);

  const pushToast = useCallback((title, kind = "ok") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, title, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  // scroll listeners
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 12);
      setShowTop(y > 480);
      setProgress(h > 0 ? (y / h) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearchOpen((s) => !s); }
      if (e.key === "Escape") { setSearchOpen(false); setNotifOpen(false); setProfileOpen(false); }
      if (!e.metaKey && !e.ctrlKey && !e.altKey && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        if (e.key === "g") return; // prefix noop
      }
    };
    window.addEventListener("keydown", onKey);
    const onDown = (e) => { if (!e.target.closest?.("[data-pop]")) { setNotifOpen(false); setProfileOpen(false); } };
    document.addEventListener("mousedown", onDown);
    return () => { window.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown); };
  }, []);

  const go = (v) => { setView(v); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const unread = notifs.filter((n) => n.unread).length;

  return (
    <div className={`fg-root has-bottomnav ${dark ? "dark" : ""}`}>
      <style>{CSS}</style>

      {/* scroll progress */}
      <div className="scrollbar" style={{ width: `${progress}%` }} />

      {/* ---- NAV ---- */}
      <nav className={`nav ${scrolled || view !== "home" ? "solid" : ""}`}>
        <div className="wrap flex items-center justify-between" style={{ height: 68 }}>
          <button className="flex items-center gap-12" onClick={() => go("home")} style={{ background: "none", border: "none" }}>
            <span className="brand-badge"><Waves size={20} /></span>
            <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: "-.02em" }}>
              SafeZone <span style={{ color: "var(--secondary)" }}>Africa</span>
            </span>
          </button>

          <div className="flex items-center gap-8 hide-mobile" style={{ flexWrap: "wrap" }}>
            {NAV.map(([k, label, Icon]) => (
              <button key={k} className={`navlink ${view === k ? "on" : ""}`} onClick={() => go(k)}>
                <Icon size={16} /> {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-8">
            <button className="navlink hide-mobile" onClick={() => { geo.locate(); go("nearme"); }} aria-label="Use my location"
              title="Use my location" style={{ maxWidth: 180 }}>
              <LocateFixed size={16} color={geo.sample ? "var(--ink-2)" : "var(--accent)"} />
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {geo.status === "locating" ? "Locating…" : geo.place || "Near me"}
              </span>
            </button>
            <button className="navlink hide-mobile" onClick={() => setSearchOpen(true)} aria-label="Search" title="Search (⌘K)">
              <Search size={18} /> <kbd className="t-xs" style={{ border: "1px solid var(--border)", borderRadius: 6, padding: "1px 5px" }}>⌘K</kbd>
            </button>

            {/* notifications */}
            <div style={{ position: "relative" }} data-pop>
              <button className="navlink" onClick={() => { setNotifOpen((o) => !o); setProfileOpen(false); }} aria-label="Notifications" style={{ position: "relative" }}>
                <Bell size={18} />
                {unread > 0 && <span style={{ position: "absolute", top: 4, right: 6, width: 8, height: 8, borderRadius: "50%", background: "var(--danger)" }} />}
              </button>
              {notifOpen && (
                <div className="pop" style={{ right: 0, top: 46, width: 340 }}>
                  <div className="flex items-center justify-between" style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)" }}>
                    <strong style={{ fontSize: 15 }}>Notifications</strong>
                    <button className="btn btn-ghost btn-sm" onClick={() => setNotifs((n) => n.map((x) => ({ ...x, unread: false })))}>Mark all read</button>
                  </div>
                  <div style={{ maxHeight: 320, overflow: "auto", padding: 8 }}>
                    {notifs.length === 0 ? (
                      <EmptyState icon={Inbox} title="You're all caught up" sub="New alerts will appear here." compact />
                    ) : notifs.map((n) => (
                      <div key={n.id} className="menu-item" style={{ alignItems: "flex-start", padding: 12 }}>
                        <span className={`badge badge-${n.tone}`} style={{ padding: 7, borderRadius: 10 }}><n.icon size={15} /></span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: 13.5 }}>{n.title}</div>
                          <div className="muted t-xs mt-8" style={{ marginTop: 4 }}>{n.time}</div>
                        </div>
                        {n.unread && <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--secondary)", marginTop: 6 }} />}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* theme */}
            <button className="navlink" onClick={() => setDark((d) => !d)} aria-label="Toggle theme" title="Toggle light / dark">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* profile */}
            <div style={{ position: "relative" }} className="hide-mobile" data-pop>
              <button onClick={() => { setProfileOpen((o) => !o); setNotifOpen(false); }} style={{ border: "none", background: "none", display: "grid", placeItems: "center" }} aria-label="Account">
                <span style={{ width: 36, height: 36, borderRadius: 11, background: "linear-gradient(135deg,var(--secondary),var(--accent))", color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 14 }}>AB</span>
              </button>
              {profileOpen && (
                <div className="pop" style={{ right: 0, top: 48, width: 240, padding: 8 }}>
                  <div style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)", marginBottom: 6 }}>
                    <div style={{ fontWeight: 700 }}>Ama Boateng</div>
                    <div className="muted t-xs">ama@safezone.africa</div>
                  </div>
                  <button className="menu-item" onClick={() => { go("dashboard"); setProfileOpen(false); }}><LayoutDashboard size={16} /> Dashboard</button>
                  <button className="menu-item" onClick={() => { pushToast("Opened settings"); setProfileOpen(false); }}><Settings size={16} /> Settings</button>
                  <button className="menu-item" onClick={() => { pushToast("Profile"); setProfileOpen(false); }}><User size={16} /> Profile</button>
                  <button className="menu-item" onClick={() => pushToast("Signed out", "warn")} style={{ color: "var(--danger)" }}><LogOut size={16} /> Sign out</button>
                </div>
              )}
            </div>

            <MobileMenuButton open={menuOpen} setOpen={setMenuOpen} />
          </div>
        </div>

        {/* mobile drawer */}
        {menuOpen && (
          <div className="glass" style={{ borderTop: "1px solid var(--border)", padding: 12 }}>
            <button className="input flex items-center gap-12" style={{ marginBottom: 8 }} onClick={() => { setSearchOpen(true); setMenuOpen(false); }}>
              <Search size={16} /> <span className="muted">Search anything…</span>
            </button>
            {NAV.map(([k, label, Icon]) => (
              <button key={k} className={`navlink ${view === k ? "on" : ""}`} onClick={() => go(k)} style={{ width: "100%", justifyContent: "flex-start", padding: 12 }}>
                <Icon size={18} /> {label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ---- VIEWS ---- */}
      <main>
        {view === "home" && <Home go={go} geo={geo} />}
        {view === "nearme" && <NearMe geo={geo} go={go} pushToast={pushToast} />}
        {view === "dashboard" && <Dashboard geo={geo} go={go} />}
        {view === "map" && <MapView geo={geo} />}
        {view === "updates" && <Updates geo={geo} go={go} />}
        {view === "report" && <ReportFlow pushToast={pushToast} />}
        {view === "academy" && <Academy />}
        {view === "community" && <Community pushToast={pushToast} />}
        {view === "family" && <Family pushToast={pushToast} />}
        {view === "donate" && <Donate pushToast={pushToast} />}
      </main>

      <Footer go={go} pushToast={pushToast} />

      {/* ---- globals ---- */}
      {showTop && <button className="backtop" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUp size={18} /></button>}

      {/* emergency FAB */}
      <div className="fab">
        {fabOpen && (
          <div className="flex" style={{ flexDirection: "column", gap: 12, marginBottom: 14 }}>
            {[
              [Phone, "Call 112 (Emergency)", "danger"],
              [Siren, "Trigger local alert", "warn"],
              [FileWarning, "Report a hazard", "blue"],
              [LocateFixed, "Check hazards near me", "accent"],
            ].map(([Icon, label, tone], i) => (
              <div key={label} className="fab-action" style={{ animationDelay: `${i * 40}ms` }}>
                <span className="fab-pill">{label}</span>
                <button className={`badge badge-${tone}`} style={{ width: 44, height: 44, borderRadius: 14, justifyContent: "center" }}
                  onClick={() => { setFabOpen(false); if (label.includes("Call")) { callEmergency(); return; } pushToast(label, tone === "danger" ? "err" : tone === "warn" ? "warn" : "ok"); if (label.includes("Report")) go("report"); if (label.includes("near me")) { geo.locate(); go("nearme"); } }}>
                  <Icon size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
        <button className={`fab-main ${fabOpen ? "open" : ""}`} onClick={() => setFabOpen((o) => !o)} aria-label="Emergency actions">
          {fabOpen ? <Plus size={26} /> : <Siren size={26} />}
        </button>
      </div>

      {/* floating chat */}
      <ChatSupport dark={dark} />

      {/* mobile bottom tab bar + emergency sheet */}
      <BottomNav view={view} go={go} onSos={() => setSosOpen(true)} />
      {sosOpen && <SosSheet close={() => setSosOpen(false)} go={go} geo={geo} onCall={callEmergency} />}

      {/* search modal */}
      {searchOpen && <SearchModal close={() => setSearchOpen(false)} go={go} />}

      {/* toasts */}
      <div style={{ position: "fixed", right: 20, top: 84, zIndex: 90, display: "flex", flexDirection: "column", gap: 10 }}>
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.kind === "err" ? "err" : t.kind === "warn" ? "warn" : ""}`}>
            {t.kind === "err" ? <TriangleAlert size={18} color="var(--danger)" /> : t.kind === "warn" ? <Bell size={18} color="var(--warning)" /> : <CheckCircle2 size={18} color="var(--accent)" />}
            <span style={{ fontSize: 14, fontWeight: 600 }}>{t.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* mobile menu button needs media query → use matchMedia */
function MobileMenuButton({ open, setOpen }) {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width:860px)");
    const f = () => setMobile(mq.matches); f();
    mq.addEventListener("change", f); return () => mq.removeEventListener("change", f);
  }, []);
  if (!mobile) return null;
  return <button className="btn btn-ghost btn-sm" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={20} /> : <Menu size={20} />}</button>;
}

/* ============================================================ HOME */
function Home({ go, geo }) {
  const stats = [
    [Users, "128,400", "People protected", "accent"],
    [FileWarning, "9,210", "Reports verified", "blue"],
    [MapPin, "47", "Districts mapped", "warn"],
    [ShieldCheck, "3,860", "Families prepared", "accent"],
  ];
  const features = [
    [Siren, "Early-warning alerts", "Get district-level warnings before water reaches your street, by SMS and in-app."],
    [MapPin, "Live risk map", "See verified flood reports, river levels and high-risk zones updated in real time."],
    [FileWarning, "One-tap reporting", "Report rising water with a photo and location in under a minute — even offline."],
    [GraduationCap, "Readiness academy", "Short lessons that teach your household what to do before, during and after a flood."],
    [Users, "Community network", "Coordinate with neighbours, volunteers and local responders in one feed."],
    [Heart, "Relief & recovery", "Direct support to affected families with transparent, traceable donations."],
  ];
  const steps = [
    ["Sense", "Sensors, forecasts and resident reports feed one shared picture of risk.", CloudRain],
    ["Warn", "SafeZone issues clear, district-level warnings the moment thresholds are crossed.", Siren],
    ["Act", "Households follow a personal readiness plan and coordinate with their community.", ShieldCheck],
  ];
  return (
    <div className="wrap" style={{ paddingTop: 28, paddingBottom: 64 }}>
      {/* HERO */}
      <section className="hero card-pad" style={{ padding: "clamp(28px,5vw,56px)", paddingBottom: 92, marginTop: 8 }}>
        <div className="cols-hero" style={{ alignItems: "center", position: "relative", zIndex: 2 }}>
          <div>
            <span className="badge" style={{ background: "rgba(255,255,255,.14)", color: "#dcebfb" }}><Sparkles size={13} /> Built for African communities</span>
            <h1 className="t-hero" style={{ marginTop: 16, color: "#fff" }}>Stay ahead of the water.</h1>
            <p className="t-body" style={{ marginTop: 16, maxWidth: 460, color: "#cdddee" }}>
              SafeZone Africa turns live weather, river sensors, wildfire and health signals into clear, location-aware warnings — so communities prepare, respond and recover together.
            </p>
            <div className="flex gap-12 mt-24" style={{ flexWrap: "wrap" }}>
              <Btn size="lg" onClick={() => go("dashboard")} style={{ background: "#fff", color: "var(--primary)" }}>Open dashboard <ArrowRight size={18} /></Btn>
              <Btn variant="secondary" size="lg" onClick={() => go("report")} style={{ color: "#fff", borderColor: "rgba(255,255,255,.4)" }}>Report a hazard</Btn>
            </div>
            <div className="flex gap-24 mt-40" style={{ flexWrap: "wrap" }}>
              {[["3.8m", "Current river level"], ["High", "Accra risk today"], ["24/7", "Monitoring"]].map(([n, l]) => (
                <div key={l}><div style={{ fontSize: 22, fontWeight: 800, color: "#fff" }}>{n}</div><div className="t-sm" style={{ color: "#cdddee" }}>{l}</div></div>
              ))}
            </div>
          </div>
          <div className="hide-mobile">
            <div className="glass card-pad" style={{ borderRadius: 22, background: "rgba(255,255,255,.1)", borderColor: "rgba(255,255,255,.18)" }}>
              <div className="flex items-center justify-between"><span style={{ color: "#dcebfb", fontWeight: 700 }}>Odaw River gauge</span><Badge tone="danger">Rising</Badge></div>
              <div style={{ height: 130, marginTop: 12 }}>
                <ResponsiveContainer><AreaChart data={rainData}><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7cc4ff" stopOpacity={.6} /><stop offset="100%" stopColor="#7cc4ff" stopOpacity={0} /></linearGradient></defs><Area dataKey="level" stroke="#bfe0ff" strokeWidth={2} fill="url(#hg)" /></AreaChart></ResponsiveContainer>
              </div>
              <div className="gauge" style={{ marginTop: 6 }}><span style={{ width: "78%" }} /></div>
              <div className="flex justify-between t-xs" style={{ color: "#9fc0e0", marginTop: 6 }}><span>Safe</span><span>Watch</span><span>Danger</span></div>
            </div>
          </div>
        </div>
        <svg className="hero-wave" viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0,64 C240,110 480,10 720,48 C960,86 1200,20 1440,56 L1440,120 L0,120 Z" fill="#bfe0ff" /></svg>
      </section>

      {/* emergency alert ribbon */}
      <Reveal>
        <div className="card card-pad mt-24" style={{ borderLeft: "4px solid var(--danger)", display: "flex", gap: 14, alignItems: "center" }}>
          <span className="badge badge-danger" style={{ padding: 9, borderRadius: 12 }}><TriangleAlert size={18} /></span>
          <div style={{ flex: 1 }}>
            <strong>Active warning · Greater Accra</strong>
            <div className="muted t-sm">Heavy rainfall expected 4–9pm. Residents near the Odaw and Korle lagoons should move valuables to higher ground.</div>
          </div>
          <Btn variant="danger" size="sm" onClick={() => go("map")}>View map</Btn>
        </div>
      </Reveal>

      {/* stats */}
      <div className="grid mt-24" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
        {stats.map(([Icon, n, l, tone], i) => (
          <Reveal key={l} delay={i * 60}>
            <div className="card card-pad card-hover stat">
              <span className={`badge badge-${tone}`} style={{ padding: 9, borderRadius: 12, width: 40 }}><Icon size={18} /></span>
              <span className="n">{n}</span><span className="muted t-sm">{l}</span>
            </div>
          </Reveal>
        ))}
      </div>

      {/* features */}
      <SectionHead eyebrow="Capabilities" title="Everything a community needs in one place" sub="Designed to work on low-end phones and patchy networks." />
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
        {features.map(([Icon, t, d], i) => (
          <Reveal key={t} delay={i * 50}>
            <div className="card card-pad card-hover" style={{ height: "100%" }}>
              <span className="badge badge-blue" style={{ padding: 10, borderRadius: 14, width: 44 }}><Icon size={20} /></span>
              <h3 className="t-card" style={{ marginTop: 14, fontSize: 18 }}>{t}</h3>
              <p className="muted t-sm mt-8">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* how it works */}
      <SectionHead eyebrow="How it works" title="From signal to safety in three steps" />
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
        {steps.map(([t, d, Icon], i) => (
          <Reveal key={t} delay={i * 80}>
            <div className="card card-pad" style={{ height: "100%" }}>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: 40, fontWeight: 800, color: "var(--border)" }}>{String(i + 1).padStart(2, "0")}</span>
                <span className="badge badge-accent" style={{ padding: 10, borderRadius: 14 }}><Icon size={20} /></span>
              </div>
              <h3 className="t-card mt-16" style={{ fontSize: 19 }}>{t}</h3>
              <p className="muted t-sm mt-8">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* testimonials */}
      <SectionHead eyebrow="Trusted locally" title="What residents and responders say" />
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        {[
          ["The alert gave us two hours. We moved the children and the shop stock before the water came.", "Akosua M.", "Resident, Adabraka"],
          ["We finally see reports from the whole district on one map instead of scattered WhatsApp messages.", "Insp. Daniel K.", "NADMO volunteer coordinator"],
          ["The academy lessons are short enough that my whole family actually finished them.", "Yaw O.", "Resident, Tamale"],
        ].map(([q, n, r], i) => (
          <Reveal key={n} delay={i * 60}>
            <div className="card card-pad card-hover" style={{ height: "100%" }}>
              <div style={{ color: "var(--warning)", fontSize: 18 }}>★★★★★</div>
              <p className="t-body mt-16">“{q}”</p>
              <div className="flex items-center gap-12 mt-24">
                <span style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg,var(--secondary),var(--accent))", color: "#fff", display: "grid", placeItems: "center", fontWeight: 700 }}>{n[0]}</span>
                <div><div style={{ fontWeight: 700, fontSize: 14 }}>{n}</div><div className="muted t-xs">{r}</div></div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* partners */}
      <SectionHead eyebrow="Partners" title="Working with the people who respond" />
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>
        {["NADMO", "Ghana Met", "Red Cross", "Hydrological Services", "UNICEF", "District Assemblies"].map((p, i) => (
          <Reveal key={p} delay={i * 40}>
            <div className="card card-pad flex items-center gap-12" style={{ justifyContent: "center" }}>
              <Building2 size={18} className="muted" /><span style={{ fontWeight: 700 }} className="muted">{p}</span>
            </div>
          </Reveal>
        ))}
      </div>

      {/* CTA */}
      <Reveal>
        <div className="hero card-pad mt-40" style={{ padding: "clamp(28px,5vw,48px)", paddingBottom: 92, textAlign: "center" }}>
          <h2 className="t-page" style={{ color: "#fff", position: "relative", zIndex: 2 }}>Prepare your household today</h2>
          <p className="t-body" style={{ color: "#cdddee", maxWidth: 520, margin: "12px auto 0", position: "relative", zIndex: 2 }}>It takes five minutes to set up alerts for your district and build a family safety plan.</p>
          <div className="flex gap-12" style={{ justifyContent: "center", marginTop: 24, position: "relative", zIndex: 2 }}>
            <Btn size="lg" onClick={() => go("family")} style={{ background: "#fff", color: "var(--primary)" }}>Build my safety plan</Btn>
            <Btn variant="secondary" size="lg" onClick={() => go("academy")} style={{ color: "#fff", borderColor: "rgba(255,255,255,.4)" }}>Start learning</Btn>
          </div>
          <svg className="hero-wave" viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0,64 C240,110 480,10 720,48 C960,86 1200,20 1440,56 L1440,120 L0,120 Z" fill="#bfe0ff" /></svg>
        </div>
      </Reveal>
    </div>
  );
}

function SectionHead({ eyebrow, title, sub }) {
  return (
    <Reveal>
      <div style={{ margin: "56px 0 24px", maxWidth: 640 }}>
        <span className="badge badge-blue">{eyebrow}</span>
        <h2 className="t-sec mt-16">{title}</h2>
        {sub && <p className="muted t-body mt-8">{sub}</p>}
      </div>
    </Reveal>
  );
}

/* ============================================================ DASHBOARD */
function Dashboard({ geo, go }) {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1100); return () => clearTimeout(t); }, []);
  const kpis = [
    [Droplets, "3.8m", "Odaw level", "+0.6m today", "danger"],
    [CloudRain, "110mm", "Rain (24h)", "Above average", "warn"],
    [FileWarning, "42", "Open reports", "12 new", "blue"],
    [Users, "1,284", "People alerted", "Greater Accra", "accent"],
  ];
  const reports = [
    ["Korle Lagoon overflow", "Accra Central", "High", "danger", "12m"],
    ["Drain blocked, water rising", "Adabraka", "Medium", "warn", "34m"],
    ["Street flooded near market", "Kaneshie", "Medium", "warn", "1h"],
    ["Standing water cleared", "Osu", "Low", "accent", "2h"],
  ];
  const activity = [
    [CheckCircle2, "Your report was verified by NADMO", "8m ago", "accent"],
    [Siren, "Warning issued for Odaw catchment", "26m ago", "warn"],
    [Users, "14 neighbours joined Adabraka group", "1h ago", "blue"],
    [GraduationCap, "You completed “Before a flood”", "3h ago", "accent"],
  ];

  const quickStats = [
    [CloudRain, "110mm", "Rain, 24h"],
    [Users, "1,284", "People alerted"],
    [FileWarning, "42", "Open reports"],
  ];

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="wrap" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <PageHead title="Dashboard" sub="Greater Accra · live overview" badge={<Badge tone="danger">High risk</Badge>} />

      {/* command-center hero: risk score + live conditions + quick actions, one glanceable surface */}
      <Reveal>
        <div className="card dash-hero mt-24">
          <div className="dash-hero-dial">
            <RiskDial value={78} />
          </div>

          <div className="dash-hero-mid">
            <div className="flex items-center gap-8" style={{ flexWrap: "wrap" }}>
              <Badge tone="danger">High risk · act now</Badge>
              {geo.sample && <Badge tone="muted">sample area</Badge>}
              {geo.offline && <Badge tone="warn">offline data</Badge>}
            </div>
            <h2 className="t-sec" style={{ marginTop: 10, fontSize: 22 }}>{geo.place || "Greater Accra"}</h2>
            {geo?.cur ? (
              <div className="flex items-center gap-8 muted t-sm mt-8" style={{ flexWrap: "wrap" }}>
                {React.createElement(wmo(geo.cur.weather_code)[1], { size: 16 })}
                <span>{Math.round(geo.cur.temperature_2m)}°C · {wmo(geo.cur.weather_code)[0]} · wind {Math.round(geo.cur.wind_speed_10m)} km/h · {Math.round(geo.cur.relative_humidity_2m)}% humidity</span>
              </div>
            ) : (
              <p className="muted t-sm mt-8">Move valuables and review your family plan.</p>
            )}
            <div className="dash-hero-stats mt-16">
              {quickStats.map(([Icon, n, l]) => (
                <div key={l} className="flex items-center gap-8">
                  <Icon size={15} className="muted" />
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{n}</span>
                  <span className="muted t-xs">{l}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="dash-hero-actions">
            <Btn onClick={() => { geo.locate(); go("nearme"); }}><LocateFixed size={15} /> Hazards near me</Btn>
            <Btn variant="secondary" onClick={() => go("report")}><FileWarning size={15} /> Report a hazard</Btn>
            <a href="tel:112" className="btn btn-danger btn-sm" style={{ width: "100%" }}><PhoneCall size={14} /> Call 112</a>
          </div>
        </div>
      </Reveal>

      {/* KPI tiles */}
      <div className="grid mt-24" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
        {kpis.map(([Icon, n, l, sub, tone]) => (
          <div key={l} className="card card-pad card-hover dash-kpi">
            <span className={`badge badge-${tone} dash-kpi-icon`}><Icon size={18} /></span>
            <div className="dash-kpi-body">
              <div className="stat"><span className="n">{n}</span><span className="muted t-sm">{l}</span></div>
              <div className={`badge badge-${tone} mt-8`}>{sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="cols-main mt-24" style={{ alignItems: "start" }}>
        {/* charts */}
        <div className="card card-pad">
          <div className="flex items-center justify-between">
            <h3 className="t-card" style={{ fontSize: 18 }}>Rainfall & river level</h3>
            <Badge tone="blue">Last 7 days</Badge>
          </div>
          <div style={{ height: 240, marginTop: 16 }}>
            <ResponsiveContainer>
              <AreaChart data={rainData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--secondary)" stopOpacity={.35} /><stop offset="100%" stopColor="var(--secondary)" stopOpacity={0} /></linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--danger)" stopOpacity={.3} /><stop offset="100%" stopColor="var(--danger)" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="d" stroke="var(--ink-2)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--ink-2)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--elev)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--ink)" }} />
                <Area dataKey="mm" name="Rain (mm)" stroke="var(--secondary)" strokeWidth={2} fill="url(#g1)" />
                <Area dataKey="level" name="Level (m)" stroke="var(--danger)" strokeWidth={2} fill="url(#g2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div style={{ height: 180, marginTop: 8 }}>
            <ResponsiveContainer>
              <BarChart data={regionReports}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="r" stroke="var(--ink-2)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--elev)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--ink)" }} cursor={{ fill: "color-mix(in srgb,var(--secondary) 10%,transparent)" }} />
                <Bar dataKey="v" name="Reports" fill="var(--primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* activity timeline */}
        <div className="card card-pad">
          <h3 className="t-card" style={{ fontSize: 18 }}>Recent activity</h3>
          <div style={{ marginTop: 14, position: "relative" }}>
            {activity.map(([Icon, t, time, tone], i) => (
              <div key={i} className="flex gap-12" style={{ paddingBottom: i === activity.length - 1 ? 0 : 18, position: "relative" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <span className={`badge badge-${tone}`} style={{ padding: 7, borderRadius: 10 }}><Icon size={14} /></span>
                  {i !== activity.length - 1 && <span style={{ width: 2, flex: 1, background: "var(--border)", marginTop: 4 }} />}
                </div>
                <div><div style={{ fontWeight: 600, fontSize: 14 }}>{t}</div><div className="muted t-xs" style={{ marginTop: 2 }}>{time}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* recent reports — card list */}
      <div className="card card-pad mt-24">
        <div className="flex items-center justify-between">
          <h3 className="t-card" style={{ fontSize: 18 }}>Recent reports</h3>
          <Btn variant="secondary" size="sm"><Filter size={15} /> Filter</Btn>
        </div>
        <div className="dash-reports mt-16">
          {reports.map(([t, loc, sev, tone, time], i) => (
            <button key={i} className="dash-report-row" style={{ borderLeftColor: `var(--${tone === "danger" ? "danger" : tone === "warn" ? "warning" : tone === "accent" ? "accent" : "secondary"})` }}>
              <div className="dash-report-main">
                <div style={{ fontWeight: 600, fontSize: 14 }}>{t}</div>
                <div className="muted t-xs mt-8">{loc} · {time}</div>
              </div>
              <Badge tone={tone}>{sev}</Badge>
              <ChevronRight size={16} className="muted" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function RiskDial({ value }) {
  const r = 52, c = 2 * Math.PI * r, off = c - (value / 100) * c;
  return (
    <div style={{ position: "relative", width: 140, height: 140, margin: "16px auto" }}>
      <svg width="140" height="140" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="70" cy="70" r={r} stroke="var(--border)" strokeWidth="12" fill="none" />
        <circle cx="70" cy="70" r={r} stroke="var(--danger)" strokeWidth="12" fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={off} style={{ transition: "stroke-dashoffset 1s ease" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
        <div style={{ textAlign: "center" }}><div style={{ fontSize: 30, fontWeight: 800 }}>{value}</div><div className="muted t-xs">/ 100</div></div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="wrap" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <Sk w={220} h={32} /><div style={{ marginTop: 10 }}><Sk w={300} h={16} /></div>
      <div className="card card-pad mt-24 flex items-center gap-24" style={{ flexWrap: "wrap" }}>
        <Sk w={140} h={140} r={70} />
        <div style={{ flex: 1, minWidth: 200 }}>
          <Sk w={120} h={22} r={20} /><div style={{ marginTop: 12 }}><Sk w={200} h={22} /></div><div style={{ marginTop: 10 }}><Sk w={260} h={14} /></div>
        </div>
      </div>
      <div className="grid mt-24" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
        {[0, 1, 2, 3].map((i) => <div key={i} className="card card-pad"><Sk w={40} h={40} r={12} /><div style={{ marginTop: 16 }}><Sk w={90} h={28} /></div><div style={{ marginTop: 10 }}><Sk w={70} h={14} /></div></div>)}
      </div>
      <div className="cols-main mt-24">
        <div className="card card-pad"><Sk w={180} h={20} /><div style={{ marginTop: 18 }}><Sk h={240} r={14} /></div></div>
        <div className="card card-pad"><Sk w={140} h={20} /><div style={{ marginTop: 18 }}><Sk h={120} r={14} /></div><div style={{ marginTop: 12 }}><Sk h={80} r={14} /></div></div>
      </div>
    </div>
  );
}

function PageHead({ title, sub, badge }) {
  return (
    <Reveal>
      <div className="flex items-center justify-between" style={{ flexWrap: "wrap", gap: 12 }}>
        <div><h1 className="t-page">{title}</h1>{sub && <p className="muted t-body mt-8">{sub}</p>}</div>
        {badge}
      </div>
    </Reveal>
  );
}

/* ============================================================ NEAR ME (location-aware hazards) */
function NearMe({ geo, go, pushToast }) {
  const busy = geo.status === "locating" || geo.status === "loading";
  const overall = geo.hazards.length ? Math.max(...geo.hazards.map((h) => h.level)) : 0;
  const overallTxt = ["You're in a low-risk area right now.", "Stay aware — conditions are worth watching.", "Elevated risk nearby. Review your plan and stay alert.", "High risk near you. Act now and follow local guidance."][overall];
  const overallTone = ["accent", "accent", "warn", "danger"][overall];
  const kindLabel = { live: ["Live", "accent"], modeled: ["Modeled", "blue"], feed: ["Connect feed", "warn"] };

  // top hazard drives the action plan
  const top = geo.hazards.length ? geo.hazards.reduce((a, b) => (b.level > a.level ? b : a)) : null;
  const steps = top ? PLAYBOOK[top.key].slice(0, top.level >= 3 ? 4 : 3) : [];

  const shareStatus = async () => {
    const txt = `SafeZone Africa — I'm near ${geo.place}. Current risk: ${["Low", "Watch", "Elevated", "High"][overall]} (${top?.label}).${geo.lat && !geo.sample ? ` Location: ${geo.lat.toFixed(4)}, ${geo.lng.toFixed(4)}` : ""}`;
    try {
      if (navigator.share) { await navigator.share({ title: "My SafeZone status", text: txt }); }
      else { await navigator.clipboard?.writeText(txt); pushToast?.("Status copied to clipboard"); }
    } catch { pushToast?.("Couldn't share status", "warn"); }
  };

  return (
    <div className="wrap" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <PageHead title="Near me" sub="Live hazards for your current location"
        badge={<Btn variant="secondary" size="sm" onClick={geo.locate} disabled={busy}><RefreshCw size={15} className={busy ? "spin" : ""} /> {busy ? "Updating…" : "Update"}</Btn>} />

      {/* location + overall */}
      <Reveal>
        <div className="card card-pad mt-24" style={{ borderLeft: `4px solid var(--${overallTone === "danger" ? "danger" : overallTone === "warn" ? "warning" : "accent"})` }}>
          <div className="flex items-center justify-between" style={{ flexWrap: "wrap", gap: 12 }}>
            <div className="flex items-center gap-16">
              <span className="badge badge-blue" style={{ padding: 12, borderRadius: 16 }}><LocateFixed size={22} /></span>
              <div>
                <div className="flex items-center gap-8">
                  <strong style={{ fontSize: 18 }}>{geo.place || "Locating…"}</strong>
                  {geo.sample && <Badge tone="muted">sample area</Badge>}
                  {geo.offline && <Badge tone="warn">offline data</Badge>}
                </div>
                <div className="muted t-sm">{geo.when ? `Updated ${geo.when.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : "—"} · {geo.lat && !geo.sample ? `${geo.lat.toFixed(3)}, ${geo.lng.toFixed(3)}` : "approximate"}</div>
              </div>
            </div>
            <Badge tone={overallTone}><ShieldAlert size={13} /> {["Low", "Watch", "Elevated", "High"][overall]} overall</Badge>
          </div>
          <p className="t-body mt-16" style={{ marginTop: 14 }}>{overallTxt}</p>
          {geo.sample && (
            <Btn className="mt-16" style={{ marginTop: 14 }} onClick={geo.locate} disabled={busy}>
              <Crosshair size={16} /> Use my real location
            </Btn>
          )}
        </div>
      </Reveal>

      {/* adaptive action plan — surfaces concrete steps when risk rises */}
      {!busy && top && (
        <Reveal>
          <div className="card card-pad mt-24" style={{ marginTop: 24, borderTop: `3px solid var(--${overallTone === "danger" ? "danger" : overallTone === "warn" ? "warning" : "accent"})` }}>
            <div className="flex items-center justify-between" style={{ flexWrap: "wrap", gap: 12 }}>
              <div className="flex items-center gap-12">
                <span className={`badge badge-${top.tone}`} style={{ padding: 10, borderRadius: 14 }}><top.icon size={20} /></span>
                <div>
                  <h3 className="t-card" style={{ fontSize: 18 }}>{overall >= 2 ? "Do this now" : "Be ready"}</h3>
                  <div className="muted t-sm">Top hazard: {top.label} · {["Low", "Watch", "Elevated", "High"][top.level]}</div>
                </div>
              </div>
              {overall >= 2 && <Badge tone="danger"><Siren size={13} /> Action needed</Badge>}
            </div>

            {overall === 0 ? (
              <p className="t-body mt-16" style={{ marginTop: 14 }}>No action needed right now — keep alerts on and check back if the weather turns.</p>
            ) : (
              <ol style={{ listStyle: "none", marginTop: 16, display: "grid", gap: 10 }}>
                {steps.map((s, i) => (
                  <li key={i} className="flex items-center gap-12" style={{ padding: "12px 14px", borderRadius: 12, background: "color-mix(in srgb,var(--ink-2) 6%,transparent)" }}>
                    <span style={{ width: 26, height: 26, borderRadius: 8, flexShrink: 0, display: "grid", placeItems: "center", fontWeight: 700, fontSize: 13, background: `var(--${overallTone === "danger" ? "danger" : overallTone === "warn" ? "warning" : "accent"})`, color: "#fff" }}>{i + 1}</span>
                    <span style={{ fontWeight: 500, fontSize: 14.5 }}>{s}</span>
                  </li>
                ))}
              </ol>
            )}

            <div className="flex gap-12" style={{ marginTop: 16, flexWrap: "wrap" }}>
              <a href="tel:112" className="btn btn-danger"><Phone size={16} /> Call 112</a>
              <Btn variant="secondary" onClick={shareStatus}><Send size={16} /> Share my status</Btn>
            </div>
          </div>
        </Reveal>
      )}

      {/* current weather strip */}
      {geo.cur && (
        <div className="grid mt-24" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>
          {[
            [Thermometer, `${Math.round(geo.cur.temperature_2m)}°C`, wmo(geo.cur.weather_code)[0]],
            [Droplets, `${geo.cur.precipitation ?? 0}mm`, "Precipitation now"],
            [Wind, `${Math.round(geo.cur.wind_speed_10m)} km/h`, "Wind speed"],
            [Gauge, `${Math.round(geo.cur.relative_humidity_2m)}%`, "Humidity"],
          ].map(([Icon, n, l], i) => (
            <Reveal key={l} delay={i * 50}>
              <div className="card card-pad stat">
                <span className="badge badge-blue" style={{ padding: 9, borderRadius: 12, width: 40 }}><Icon size={18} /></span>
                <span className="n" style={{ fontSize: 26 }}>{busy ? <Sk w={70} h={26} /> : n}</span>
                <span className="muted t-sm">{l}</span>
              </div>
            </Reveal>
          ))}
        </div>
      )}

      {/* hazard cards */}
      <SectionHead eyebrow="Hazards near you" title="Four signals, one picture" />
      {busy ? (
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))" }}>
          {[0, 1, 2, 3].map((i) => <div key={i} className="card card-pad"><Sk w={44} h={44} r={12} /><div style={{ marginTop: 14 }}><Sk w={120} h={20} /></div><div style={{ marginTop: 10 }}><Sk w="80%" h={14} /></div></div>)}
        </div>
      ) : (
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))" }}>
          {geo.hazards.map((h, i) => {
            const [kl, kt] = kindLabel[h.kind];
            return (
              <Reveal key={h.key} delay={i * 60}>
                <div className="card card-pad card-hover" style={{ height: "100%", borderTop: `3px solid var(--${h.tone === "danger" ? "danger" : h.tone === "warn" ? "warning" : "accent"})` }}>
                  <div className="flex items-center justify-between">
                    <span className={`badge badge-${h.tone}`} style={{ padding: 10, borderRadius: 14 }}><h.icon size={20} /></span>
                    <Badge tone={kt}>{kl}</Badge>
                  </div>
                  <h3 className="t-card mt-16" style={{ fontSize: 18 }}>{h.label}</h3>
                  <div className={`badge badge-${h.tone} mt-8`} style={{ marginTop: 10 }}>{["Low", "Watch", "Elevated", "High"][h.level]} risk</div>
                  <p className="muted t-sm mt-8" style={{ marginTop: 10 }}>{h.status}</p>
                  {/* level meter */}
                  <div className="gauge" style={{ marginTop: 14 }}><span style={{ width: `${(h.level + 1) * 25}%`, background: `var(--${h.tone === "danger" ? "danger" : h.tone === "warn" ? "warning" : "accent"})` }} /></div>
                </div>
              </Reveal>
            );
          })}
        </div>
      )}

      {/* actions */}
      <div className="flex gap-12 mt-24" style={{ marginTop: 28, flexWrap: "wrap" }}>
        <Btn onClick={() => go("report")}><FileWarning size={16} /> Report what you see</Btn>
        <Btn variant="secondary" onClick={() => go("map")}><MapPin size={16} /> Open risk map</Btn>
        <Btn variant="secondary" onClick={() => go("family")}><ShieldCheck size={16} /> Review safety plan</Btn>
      </div>

      {/* honest data provenance */}
      <div className="card card-pad mt-24" style={{ marginTop: 28, background: "color-mix(in srgb,var(--ink-2) 5%,transparent)" }}>
        <div className="flex items-center gap-8" style={{ fontWeight: 700, fontSize: 14 }}><Activity size={15} /> Where this comes from</div>
        <p className="muted t-sm mt-8" style={{ marginTop: 8 }}>
          Weather and flood signals are live from Open-Meteo (no API key, CC BY 4.0). Wildfire risk is <strong>modeled</strong> from heat, dryness and wind — connect NASA FIRMS for confirmed fire detections. Outbreak status is a placeholder advisory — wire in your health ministry / WHO feed to make it live. In the Android build, location uses native GPS via the Capacitor Geolocation plugin.
        </p>
      </div>
    </div>
  );
}

/* ============================================================ MAP */
function MapView({ geo }) {
  const [layer, setLayer] = useState("risk");
  return (
    <div className="wrap" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <PageHead title="Risk map" sub="Verified reports, river levels and high-risk zones" badge={<Badge tone="blue">Live</Badge>} />
      <div className="cols-side mt-24" style={{ alignItems: "start" }}>
        {/* sidebar */}
        <div className="card card-pad">
          <div className="input flex items-center gap-12"><Search size={16} className="muted" /><span className="muted t-sm">Search a place…</span></div>
          <h4 className="label mt-24" style={{ marginTop: 20 }}>Layers</h4>
          {[["risk", "Risk zones", Layers], ["reports", "Live reports", FileWarning], ["rivers", "River gauges", Droplets], ["shelters", "Safe shelters", ShieldCheck]].map(([k, l, Icon]) => (
            <button key={k} className={`navlink ${layer === k ? "on" : ""}`} onClick={() => setLayer(k)} style={{ width: "100%", justifyContent: "flex-start", padding: 11, marginBottom: 4 }}>
              <Icon size={16} /> {l}
            </button>
          ))}
          <h4 className="label" style={{ marginTop: 20 }}>Legend</h4>
          {[["danger", "High risk — evacuate"], ["warn", "Watch — prepare"], ["accent", "Low — monitor"]].map(([tone, l]) => (
            <div key={tone} className="flex items-center gap-12" style={{ marginBottom: 8 }}>
              <span style={{ width: 12, height: 12, borderRadius: 4, background: `var(--${tone === "danger" ? "danger" : tone === "warn" ? "warning" : "accent"})` }} />
              <span className="t-sm">{l}</span>
            </div>
          ))}
          <Btn className="mt-16" style={{ width: "100%", marginTop: 16 }} onClick={() => geo?.locate?.()}>
            <Navigation size={16} /> {geo?.status === "locating" ? "Locating…" : "Use my location"}
          </Btn>
          {geo?.place && <p className="muted t-xs" style={{ marginTop: 8, textAlign: "center" }}>Centred on {geo.place}{geo.sample ? " (sample)" : ""}</p>}
        </div>
        {/* real map */}
        <div className="card" style={{ overflow: "hidden", position: "relative", padding: 0 }}>
          <LiveMap geo={geo} />
          <div className="glass" style={{ position: "absolute", left: 14, bottom: 14, zIndex: 1000, padding: "9px 13px", borderRadius: 12, fontSize: 13, fontWeight: 600 }}>
            {layer === "risk" ? "Risk zones" : layer === "reports" ? "Live reports" : layer === "rivers" ? "River gauges" : "Safe shelters"} · {geo.place || "your area"}
          </div>
          <button className="btn btn-primary btn-sm" style={{ position: "absolute", right: 14, bottom: 14, zIndex: 1000 }} onClick={() => geo?.locate?.()}>
            <Crosshair size={15} /> {geo?.status === "locating" ? "Locating…" : "My location"}
          </button>
        </div>
      </div>
      <p className="muted t-xs mt-16">Map tiles © OpenStreetMap contributors. Your position is detected by device GPS; in the Android build this upgrades to native high-accuracy location with live tracking.</p>
    </div>
  );
}

/* load Leaflet from CDN at runtime (not bundled in this environment) */
function useLeaflet() {
  const [ready, setReady] = useState(typeof window !== "undefined" && !!window.L);
  useEffect(() => {
    if (typeof window === "undefined" || window.L) { if (window.L) setReady(true); return; }
    if (!document.getElementById("leaflet-css")) {
      const css = document.createElement("link");
      css.id = "leaflet-css"; css.rel = "stylesheet";
      css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
      document.head.appendChild(css);
    }
    let js = document.getElementById("leaflet-js");
    if (!js) {
      js = document.createElement("script");
      js.id = "leaflet-js";
      js.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
      document.body.appendChild(js);
    }
    const onload = () => setReady(true);
    js.addEventListener("load", onload);
    return () => js.removeEventListener("load", onload);
  }, []);
  return ready;
}

const pin = (L, color) => L.divIcon({
  className: "", iconSize: [18, 18], iconAnchor: [9, 9],
  html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:3px solid #fff;box-shadow:0 0 0 2px ${color}66"></div>`,
});

/* real interactive map; falls back to an OpenStreetMap embed if the library can't load */
function LiveMap({ geo }) {
  const ready = useLeaflet();
  const elRef = useRef(null), mapRef = useRef(null), youRef = useRef(null);
  const [failed, setFailed] = useState(false), [waited, setWaited] = useState(false);
  const lat = geo.lat ?? SAMPLE.lat, lng = geo.lng ?? SAMPLE.lng;

  useEffect(() => { const t = setTimeout(() => setWaited(true), 5000); return () => clearTimeout(t); }, []);

  useEffect(() => {
    if (!ready || !elRef.current || mapRef.current) return;
    try {
      const L = window.L;
      const map = L.map(elRef.current).setView([lat, lng], 13);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
      youRef.current = L.marker([lat, lng], { icon: pin(L, "#1E88E5") }).addTo(map).bindPopup("You are here");
      // nearby sample hazard markers (replace with your reports feed)
      [[0.012, -0.008, "#E53935", "Flood report"], [-0.010, 0.014, "#FFC107", "Drain blocked"],
       [0.008, 0.017, "#E53935", "Road flooded"], [-0.015, -0.011, "#00C853", "Water cleared"]]
        .forEach(([dla, dln, c, t]) => L.marker([lat + dla, lng + dln], { icon: pin(L, c) }).addTo(map).bindPopup(t));
      mapRef.current = map;
      setTimeout(() => map.invalidateSize(), 250);
    } catch { setFailed(true); }
    return () => { try { mapRef.current?.remove(); } catch {} mapRef.current = null; };
  }, [ready]); // eslint-disable-line

  useEffect(() => {
    if (mapRef.current && geo.lat != null) { mapRef.current.setView([geo.lat, geo.lng], 14); youRef.current?.setLatLng([geo.lat, geo.lng]); }
  }, [geo.lat, geo.lng]);

  if (failed || (waited && !ready)) return <OSMEmbed lat={lat} lng={lng} />;
  return (
    <div style={{ position: "relative" }}>
      <div ref={elRef} className="leaflet-wrap" />
      {!ready && <div className="leaflet-wrap" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", background: "var(--bg)" }}><RefreshCw size={22} className="spin muted" /></div>}
    </div>
  );
}

function OSMEmbed({ lat, lng }) {
  const d = 0.02;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d}%2C${lat - d}%2C${lng + d}%2C${lat + d}&layer=mapnik&marker=${lat}%2C${lng}`;
  return <iframe title="Map" src={src} className="leaflet-wrap" style={{ border: 0, display: "block" }} loading="lazy" />;
}

/* ============================================================ REPORT (multi-step) */
function ReportFlow({ pushToast }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [data, setData] = useState({ type: "", severity: "", location: "", note: "", photo: false });
  const steps = ["Type", "Details", "Location", "Review"];
  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));
  const next = () => setStep((s) => Math.min(s + 1, 3));
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const submit = () => { setDone(true); pushToast("Report submitted — thank you", "ok"); };

  if (done) return (
    <div className="wrap" style={{ paddingTop: 80, paddingBottom: 80, textAlign: "center", maxWidth: 520 }}>
      <div className="ring" style={{ margin: "0 auto" }}>
        <svg width="44" height="44" viewBox="0 0 24 24"><path className="check" d="M5 13l4 4L19 7" /></svg>
      </div>
      <h1 className="t-page mt-24">Report received</h1>
      <p className="muted t-body mt-8">Your report is now visible to local responders and will appear on the risk map once verified. Stay safe and move to higher ground if water is rising.</p>
      <div className="flex gap-12" style={{ justifyContent: "center", marginTop: 24 }}>
        <Btn onClick={() => { setDone(false); setStep(0); setData({ type: "", severity: "", location: "", note: "", photo: false }); }}>Submit another</Btn>
      </div>
    </div>
  );

  return (
    <div className="wrap" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 720 }}>
      <PageHead title="Report a flood" sub="Takes about a minute · works offline" />
      {/* progress */}
      <div className="steps mt-24">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div style={{ textAlign: "center" }}>
              <div className={`dot ${i === step ? "on" : i < step ? "done" : ""}`}>{i < step ? <Check size={14} /> : i + 1}</div>
              <div className="t-xs muted" style={{ marginTop: 6, width: 60 }}>{s}</div>
            </div>
            {i < steps.length - 1 && <div className={`bar ${i < step ? "fill" : ""}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="card card-pad mt-24" key={step} style={{ animation: "fadeUp .25s ease" }}>
        {step === 0 && (
          <>
            <h3 className="t-card" style={{ fontSize: 18 }}>What are you reporting?</h3>
            <div className="grid mt-16" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>
              {[["Rising water", Droplets], ["Blocked drain", TriangleAlert], ["Road flooded", Navigation], ["Property damage", FileWarning]].map(([t, Icon]) => (
                <button key={t} className={`card card-pad card-hover ${data.type === t ? "" : ""}`} onClick={() => set("type", t)}
                  style={{ textAlign: "left", borderColor: data.type === t ? "var(--secondary)" : "var(--border)", borderWidth: 2 }}>
                  <span className="badge badge-blue" style={{ padding: 9, borderRadius: 12 }}><Icon size={18} /></span>
                  <div style={{ fontWeight: 700, marginTop: 12 }}>{t}</div>
                </button>
              ))}
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <h3 className="t-card" style={{ fontSize: 18 }}>How serious is it?</h3>
            <div className="flex gap-12 mt-16" style={{ flexWrap: "wrap" }}>
              {[["Low", "accent"], ["Medium", "warn"], ["High", "danger"]].map(([s, tone]) => (
                <button key={s} className={`badge badge-${tone}`} onClick={() => set("severity", s)}
                  style={{ padding: "12px 20px", fontSize: 15, borderRadius: 12, border: data.severity === s ? "2px solid currentColor" : "2px solid transparent" }}>{s}</button>
              ))}
            </div>
            <label className="label" style={{ marginTop: 20 }}>Add a note (optional)</label>
            <textarea className="input" rows={3} placeholder="e.g. Water is knee-high near the market entrance" value={data.note} onChange={(e) => set("note", e.target.value)} />
            <label className="label" style={{ marginTop: 16 }}>Photo</label>
            <button className="card card-pad" onClick={() => set("photo", !data.photo)} style={{ width: "100%", borderStyle: "dashed", textAlign: "center", borderColor: data.photo ? "var(--accent)" : "var(--border)" }}>
              {data.photo ? <><CheckCircle2 size={22} color="var(--accent)" /><div style={{ fontWeight: 600, marginTop: 8 }}>Photo attached</div></> : <><Camera size={22} className="muted" /><div className="muted" style={{ marginTop: 8 }}>Tap to add a photo</div></>}
            </button>
          </>
        )}
        {step === 2 && (
          <>
            <h3 className="t-card" style={{ fontSize: 18 }}>Where is it?</h3>
            <Btn className="mt-16" style={{ width: "100%" }} onClick={() => set("location", "Adabraka, Accra (GPS)")}><Navigation size={16} /> Use my current location</Btn>
            <label className="label" style={{ marginTop: 16 }}>Or type the area</label>
            <input className="input" placeholder="Neighbourhood, landmark or district" value={data.location} onChange={(e) => set("location", e.target.value)} />
            <div className="card" style={{ height: 180, marginTop: 16, background: "linear-gradient(135deg,#dbeafe,#eff6ff)", display: "grid", placeItems: "center", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px)", backgroundSize: "32px 32px", opacity: .5 }} />
              <MapPin size={30} color="var(--danger)" fill="var(--danger)" fillOpacity={.2} style={{ position: "relative" }} />
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <h3 className="t-card" style={{ fontSize: 18 }}>Review & submit</h3>
            <div className="mt-16" style={{ display: "grid", gap: 2 }}>
              {[["Type", data.type || "—"], ["Severity", data.severity || "—"], ["Location", data.location || "—"], ["Note", data.note || "—"], ["Photo", data.photo ? "Attached" : "None"]].map(([k, v]) => (
                <div key={k} className="flex justify-between" style={{ padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                  <span className="muted t-sm">{k}</span><span style={{ fontWeight: 600, fontSize: 14, textAlign: "right", maxWidth: "60%" }}>{v}</span>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="flex justify-between mt-24" style={{ marginTop: 28 }}>
          <Btn variant="ghost" onClick={back} disabled={step === 0}><ChevronLeft size={16} /> Back</Btn>
          {step < 3
            ? <Btn onClick={next} disabled={step === 0 && !data.type}>Continue <ChevronRight size={16} /></Btn>
            : <Btn variant="danger" onClick={submit}>Submit report</Btn>}
        </div>
      </div>
    </div>
  );
}

/* ============================================================ ACADEMY */
function Academy() {
  const [q, setQ] = useState("");
  const courses = [
    ["Before a flood", "Preparedness", 100, "accent", 6],
    ["During a flood", "Response", 60, "blue", 5],
    ["After a flood", "Recovery", 20, "warn", 4],
    ["Protecting children", "Family", 0, "muted", 4],
    ["Water-borne disease", "Health", 0, "muted", 3],
    ["Reading the river", "Monitoring", 0, "muted", 5],
  ];
  const shown = courses.filter((c) => c[0].toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="wrap" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <PageHead title="Readiness academy" sub="Short lessons for your whole household" badge={<Badge tone="accent"><Award size={13} /> 2 badges earned</Badge>} />
      <div className="card card-pad mt-24 flex items-center gap-12">
        <Search size={18} className="muted" />
        <input className="input" style={{ border: "none", background: "transparent", padding: 0 }} placeholder="Search lessons…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {shown.length === 0 ? <div className="mt-24"><EmptyState icon={Search} title="No lessons match" sub="Try a different word, like “flood” or “children”." /></div> : (
        <div className="grid mt-24" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          {shown.map(([t, cat, prog, tone, lessons], i) => (
            <Reveal key={t} delay={i * 50}>
              <div className="card card-pad card-hover" style={{ height: "100%" }}>
                <div className="flex items-center justify-between"><Badge tone={tone}>{cat}</Badge>{prog === 100 && <Award size={18} color="var(--accent)" />}</div>
                <h3 className="t-card mt-16" style={{ fontSize: 18 }}>{t}</h3>
                <p className="muted t-sm mt-8">{lessons} short lessons · ~{lessons * 3} min</p>
                <div className="gauge mt-16" style={{ marginTop: 16 }}><span style={{ width: `${prog}%`, background: prog === 100 ? "var(--accent)" : "var(--secondary)" }} /></div>
                <div className="flex justify-between items-center mt-8" style={{ marginTop: 10 }}>
                  <span className="muted t-xs">{prog}% complete</span>
                  <Btn variant={prog === 0 ? "primary" : "secondary"} size="sm">{prog === 0 ? "Start" : prog === 100 ? "Review" : "Continue"}</Btn>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================ COMMUNITY */
function Community({ pushToast }) {
  const [posts, setPosts] = useState([
    { id: 1, name: "Akosua M.", role: "Adabraka", time: "20m", text: "Drain on Kojo Thompson Rd is fully blocked again. Water already at the kerb — please avoid if you can.", likes: 24, liked: false, comments: 5, tone: "warn" },
    { id: 2, name: "Insp. Daniel K.", role: "NADMO volunteer", time: "1h", text: "Sandbags available at the Adabraka community centre. Bring a friend to help carry. We have about 200 left.", likes: 58, liked: false, comments: 12, tone: "accent" },
    { id: 3, name: "Yaw O.", role: "Kaneshie", time: "2h", text: "Market traders moved stock to the upper level early today thanks to the alert. Thank you SafeZone 🙏", likes: 41, liked: false, comments: 8, tone: "blue" },
  ]);
  const [draft, setDraft] = useState("");
  const like = (id) => setPosts((p) => p.map((x) => x.id === id ? { ...x, liked: !x.liked, likes: x.likes + (x.liked ? -1 : 1) } : x));
  const post = () => { if (!draft.trim()) return; setPosts((p) => [{ id: Date.now(), name: "Ama Boateng", role: "You", time: "now", text: draft, likes: 0, liked: false, comments: 0, tone: "muted" }, ...p]); setDraft(""); pushToast("Posted to community"); };
  return (
    <div className="wrap" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 680 }}>
      <PageHead title="Community" sub="Coordinate with neighbours and responders" />
      <div className="card card-pad mt-24">
        <textarea className="input" rows={2} placeholder="Share an update with your community…" value={draft} onChange={(e) => setDraft(e.target.value)} />
        <div className="flex justify-between items-center mt-16">
          <span className="muted t-sm flex items-center gap-8"><Camera size={16} /> Add photo</span>
          <Btn size="sm" onClick={post} disabled={!draft.trim()}><Send size={15} /> Post</Btn>
        </div>
      </div>
      <div className="grid mt-24" style={{ gap: 16 }}>
        {posts.map((p, i) => (
          <Reveal key={p.id} delay={i * 40}>
            <div className="card card-pad card-hover">
              <div className="flex items-center gap-12">
                <span style={{ width: 42, height: 42, borderRadius: 13, background: "linear-gradient(135deg,var(--secondary),var(--accent))", color: "#fff", display: "grid", placeItems: "center", fontWeight: 700 }}>{p.name[0]}</span>
                <div style={{ flex: 1 }}>
                  <div className="flex items-center gap-8"><strong style={{ fontSize: 15 }}>{p.name}</strong><Badge tone={p.tone}>{p.role}</Badge></div>
                  <div className="muted t-xs">{p.time} ago</div>
                </div>
              </div>
              <p className="t-body mt-16">{p.text}</p>
              <div className="flex gap-24 mt-16" style={{ borderTop: "1px solid var(--border)", paddingTop: 14 }}>
                <button className="btn btn-ghost btn-sm" onClick={() => like(p.id)} style={{ color: p.liked ? "var(--danger)" : "var(--ink-2)" }}>
                  <Heart size={16} fill={p.liked ? "var(--danger)" : "none"} /> {p.likes}
                </button>
                <button className="btn btn-ghost btn-sm"><MessageCircle size={16} /> {p.comments}</button>
                <button className="btn btn-ghost btn-sm" onClick={() => pushToast("Link copied")}><Send size={16} /> Share</button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ============================================================ FAMILY SAFETY */
function Family({ pushToast }) {
  const [items, setItems] = useState([
    { id: 1, t: "Agree a family meeting point on high ground", done: true },
    { id: 2, t: "Save emergency numbers (112, NADMO, neighbour)", done: true },
    { id: 3, t: "Pack a go-bag: documents, water, torch, power bank", done: false },
    { id: 4, t: "Know your safest evacuation route", done: false },
    { id: 5, t: "Move valuables and electrics above flood line", done: false },
    { id: 6, t: "Plan for children, elderly and pets", done: false },
    { id: 7, t: "Turn off electricity if water enters the home", done: false },
  ]);
  const toggle = (id) => setItems((x) => x.map((i) => i.id === id ? { ...i, done: !i.done } : i));
  const done = items.filter((i) => i.done).length;
  const pct = Math.round((done / items.length) * 100);
  return (
    <div className="wrap" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 760 }}>
      <PageHead title="Family safety plan" sub="A printable checklist for your household" badge={<Badge tone={pct === 100 ? "accent" : "warn"}>{pct}% ready</Badge>} />
      <div className="card card-pad mt-24">
        <div className="flex items-center justify-between"><strong>Your readiness</strong><span className="muted t-sm">{done} of {items.length} done</span></div>
        <div className="gauge mt-16" style={{ marginTop: 14, height: 12 }}><span style={{ width: `${pct}%`, background: pct === 100 ? "var(--accent)" : "linear-gradient(90deg,var(--warning),var(--accent))" }} /></div>
      </div>
      <div className="grid mt-24" style={{ gap: 12 }}>
        {items.map((i) => (
          <button key={i.id} className="card card-pad flex items-center gap-16" onClick={() => toggle(i.id)} style={{ textAlign: "left" }}>
            <span style={{ width: 30, height: 30, borderRadius: 9, display: "grid", placeItems: "center", flexShrink: 0, background: i.done ? "var(--accent)" : "transparent", border: i.done ? "none" : "2px solid var(--border)", color: "#fff", transition: ".2s" }}>{i.done && <Check size={16} />}</span>
            <span style={{ fontWeight: 600, textDecoration: i.done ? "line-through" : "none", color: i.done ? "var(--ink-2)" : "var(--ink)" }}>{i.t}</span>
          </button>
        ))}
      </div>
      <div className="flex gap-12 mt-24" style={{ marginTop: 24, flexWrap: "wrap" }}>
        <Btn onClick={() => window.print()}><FileWarning size={16} /> Print checklist</Btn>
        <Btn variant="secondary" onClick={() => pushToast("Plan shared with family")}>Share with family</Btn>
      </div>
    </div>
  );
}

/* ============================================================ DONATE */
function Donate({ pushToast }) {
  const [amt, setAmt] = useState(100);
  const amounts = [50, 100, 250, 500];
  return (
    <div className="wrap" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <PageHead title="Support flood relief" sub="Direct, traceable help for affected families" />
      <div className="cols-2 mt-24" style={{ alignItems: "start" }}>
        <div className="grid" style={{ gap: 24 }}>
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[["GHS 1.2M", "Raised this year"], ["3,860", "Families helped"], ["47", "Communities reached"], ["100%", "Goes to relief"]].map(([n, l]) => (
              <div key={l} className="card card-pad stat"><span className="n" style={{ fontSize: 24 }}>{n}</span><span className="muted t-sm">{l}</span></div>
            ))}
          </div>
          <div className="card card-pad">
            <h3 className="t-card" style={{ fontSize: 18 }}>A story from Adabraka</h3>
            <p className="muted t-body mt-16">“After the June floods we lost almost everything on the ground floor. The relief fund covered clean water and a mattress for the children within two days.” — Comfort A.</p>
          </div>
        </div>
        {/* donation card */}
        <div className="card card-pad" style={{ position: "sticky", top: 90 }}>
          <h3 className="t-card" style={{ fontSize: 18 }}>Make a donation</h3>
          <label className="label" style={{ marginTop: 16 }}>Amount (GHS)</label>
          <div className="grid" style={{ gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
            {amounts.map((a) => (
              <button key={a} onClick={() => setAmt(a)} className="btn" style={{ background: amt === a ? "var(--primary)" : "transparent", color: amt === a ? "#fff" : "var(--ink)", border: "1px solid var(--border)" }}>{a}</button>
            ))}
          </div>
          <input className="input mt-16" type="number" value={amt} onChange={(e) => setAmt(Number(e.target.value))} style={{ marginTop: 16 }} />
          <div className="badge badge-accent mt-16" style={{ marginTop: 16 }}><Droplets size={14} /> GHS {amt} ≈ clean water for {Math.max(1, Math.round(amt / 25))} families</div>
          <label className="label" style={{ marginTop: 20 }}>Pay with</label>
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {["Mobile Money", "Card"].map((m) => <button key={m} className="btn btn-secondary">{m}</button>)}
          </div>
          <Btn className="mt-24" style={{ width: "100%", marginTop: 20 }} onClick={() => pushToast(`Thank you — GHS ${amt} donated`, "ok")}><Heart size={16} /> Donate GHS {amt}</Btn>
          <p className="muted t-xs" style={{ marginTop: 12, textAlign: "center" }}><ShieldCheck size={12} style={{ verticalAlign: "-2px" }} /> Secured · encrypted · receipts emailed</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================ UPDATES (recent hazard/weather feed) */
function Updates({ geo, go }) {
  const busy = geo.status === "locating" || geo.status === "loading";
  // live items derived from the user's current conditions
  const live = [];
  if (geo.cur) {
    live.push({ icon: wmo(geo.cur.weather_code)[1], tone: "blue", kind: "live",
      title: `${wmo(geo.cur.weather_code)[0]}, ${Math.round(geo.cur.temperature_2m)}°C`,
      where: geo.place, time: "now", body: `Wind ${Math.round(geo.cur.wind_speed_10m)} km/h · humidity ${Math.round(geo.cur.relative_humidity_2m)}%.` });
  }
  geo.hazards.filter((h) => h.level >= 1).forEach((h) =>
    live.push({ icon: h.icon, tone: h.tone, kind: h.kind,
      title: `${h.label}: ${["Low", "Watch", "Elevated", "High"][h.level]}`, where: geo.place, time: "now", body: h.status }));

  // representative regional bulletins (wire to your alerts feed for production)
  const feed = [
    { icon: Droplets, tone: "danger", kind: "report", title: "Korle Lagoon overflowing", where: "Accra Central", time: "12 min ago", body: "Water crossing the road near the market. Avoid the area and seek higher ground." },
    { icon: CloudRain, tone: "warn", kind: "feed", title: "Heavy rainfall warning", where: "Greater Accra", time: "1 hr ago", body: "Ghana Met forecasts 60–90mm through the evening. Storm drains may back up." },
    { icon: Flame, tone: "warn", kind: "modeled", title: "Elevated bush-fire conditions", where: "Northern belt", time: "3 hr ago", body: "Hot, dry and windy. Avoid open burning; report smoke early." },
    { icon: Stethoscope, tone: "warn", kind: "feed", title: "Cholera advisory in effect", where: "Coastal districts", time: "Today", body: "Use treated water and wash hands. Seek care early for symptoms." },
    { icon: CheckCircle2, tone: "accent", kind: "report", title: "Osu standing water cleared", where: "Osu", time: "5 hr ago", body: "Drains reopened; road passable again." },
  ];
  const kindTag = { live: ["Live", "accent"], modeled: ["Modeled", "blue"], feed: ["Advisory", "warn"], report: ["Report", "blue"] };

  const Item = ({ it, i }) => {
    const [tl, tt] = kindTag[it.kind] || kindTag.feed;
    return (
      <Reveal delay={i * 40}>
        <div className="card card-pad card-hover flex gap-16" style={{ alignItems: "flex-start" }}>
          <span className={`badge badge-${it.tone}`} style={{ padding: 10, borderRadius: 13, flexShrink: 0 }}><it.icon size={18} /></span>
          <div style={{ flex: 1 }}>
            <div className="flex items-center justify-between" style={{ gap: 8, flexWrap: "wrap" }}>
              <strong style={{ fontSize: 15 }}>{it.title}</strong>
              <Badge tone={tt}>{tl}</Badge>
            </div>
            <div className="muted t-xs" style={{ marginTop: 3 }}>{it.where || "Your area"} · {it.time}</div>
            <p className="t-sm mt-8" style={{ marginTop: 8 }}>{it.body}</p>
          </div>
        </div>
      </Reveal>
    );
  };

  return (
    <div className="wrap" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 760 }}>
      <PageHead title="Updates" sub="Recent hazards, floods and weather"
        badge={<Btn variant="secondary" size="sm" onClick={geo.locate} disabled={busy}><RefreshCw size={15} className={busy ? "spin" : ""} /> {busy ? "Refreshing…" : "Refresh"}</Btn>} />

      {live.length > 0 && (
        <>
          <div className="flex items-center gap-8" style={{ marginTop: 24, marginBottom: 4 }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--accent)" }} />
            <strong className="t-sm">For your location · {geo.place}{geo.sample ? " (sample)" : ""}</strong>
          </div>
          <div className="grid" style={{ gap: 12, marginTop: 8 }}>{live.map((it, i) => <Item key={"l" + i} it={it} i={i} />)}</div>
        </>
      )}

      <div className="flex items-center gap-8" style={{ marginTop: 28, marginBottom: 4 }}>
        <Bell size={15} className="muted" /><strong className="t-sm">Regional bulletins</strong>
      </div>
      <div className="grid" style={{ gap: 12, marginTop: 8 }}>{feed.map((it, i) => <Item key={"f" + i} it={it} i={i} />)}</div>

      <div className="card card-pad mt-24" style={{ marginTop: 24, background: "color-mix(in srgb,var(--ink-2) 5%,transparent)" }}>
        <p className="muted t-sm">Items tagged <strong>Live</strong> come from Open-Meteo for your coordinates. Bulletins are representative — connect Ghana Met, NADMO and health-authority feeds to make every card live. In the app, enabling notifications pushes these the moment your district's risk changes.</p>
      </div>
    </div>
  );
}


function BottomNav({ view, go, onSos }) {
  return (
    <nav className="bottomnav" aria-label="Primary">
      <div className="bn-inner">
        <button className={`bn-item ${view === "home" ? "on" : ""}`} onClick={() => go("home")}><HomeIcon size={20} /><span>Home</span></button>
        <button className={`bn-item ${view === "map" ? "on" : ""}`} onClick={() => go("map")}><MapPin size={20} /><span>Map</span></button>
        <button className="bn-item bn-sos" onClick={onSos} aria-label="Emergency"><span className="knob"><Siren size={26} /></span></button>
        <button className={`bn-item ${view === "updates" ? "on" : ""}`} onClick={() => go("updates")}><Bell size={20} /><span>Updates</span></button>
        <button className={`bn-item ${view === "nearme" ? "on" : ""}`} onClick={() => go("nearme")}><LocateFixed size={20} /><span>Near me</span></button>
      </div>
    </nav>
  );
}

function SosSheet({ close, go, geo, onCall }) {
  const act = [
    { icon: FileWarning, label: "Report a hazard", tone: "blue", run: () => { close(); go("report"); } },
    { icon: LocateFixed, label: "Hazards near me", tone: "accent", run: () => { close(); geo.locate(); go("nearme"); } },
    { icon: Siren, label: "Alert my community", tone: "warn", run: () => { close(); } },
  ];
  return (
    <>
      <div className="sheet-overlay" onClick={close} />
      <div className="sheet" role="dialog" aria-label="Emergency actions">
        <div className="sheet-grip" />
        <div className="flex items-center justify-between" style={{ marginBottom: 12 }}>
          <strong style={{ fontSize: 17 }}>Emergency</strong>
          <button className="btn btn-ghost btn-sm" onClick={close}><X size={18} /></button>
        </div>
        <a href="tel:112" className="btn btn-danger btn-lg" style={{ width: "100%" }} onClick={onCall}>
          <PhoneCall size={18} /> Call 112 now
        </a>
        <div className="grid" style={{ gap: 10, marginTop: 12 }}>
          {act.map((a) => (
            <button key={a.label} className="card card-pad flex items-center gap-12" onClick={a.run} style={{ textAlign: "left" }}>
              <span className={`badge badge-${a.tone}`} style={{ padding: 9, borderRadius: 11 }}><a.icon size={17} /></span>
              <span style={{ fontWeight: 600 }}>{a.label}</span>
              <ChevronRight size={16} className="muted" style={{ marginLeft: "auto" }} />
            </button>
          ))}
        </div>
        <p className="muted t-xs" style={{ textAlign: "center", marginTop: 14 }}>Calling opens your phone dialer. 112 is Ghana's national emergency number.</p>
      </div>
    </>
  );
}

/* ============================================================ shared: empty state, search, chat, footer */
function EmptyState({ icon: Icon, title, sub, compact }) {
  return (
    <div style={{ textAlign: "center", padding: compact ? "24px 12px" : "48px 16px" }}>
      <div style={{ width: 56, height: 56, borderRadius: 16, margin: "0 auto", display: "grid", placeItems: "center", background: "color-mix(in srgb,var(--ink-2) 12%,transparent)" }}><Icon size={24} className="muted" /></div>
      <div style={{ fontWeight: 700, marginTop: 14 }}>{title}</div>
      <div className="muted t-sm mt-8">{sub}</div>
    </div>
  );
}

function SearchModal({ close, go }) {
  const [q, setQ] = useState("");
  const inputRef = useRef(null);
  useEffect(() => { inputRef.current?.focus(); }, []);
  const all = [
    ["Check hazards near me", "nearme", LocateFixed], ["Recent updates", "updates", Bell], ["Open dashboard", "dashboard", LayoutDashboard], ["View risk map", "map", MapPin],
    ["Report a hazard", "report", FileWarning], ["Readiness academy", "academy", GraduationCap],
    ["Community feed", "community", Users], ["Family safety plan", "family", ShieldCheck],
    ["Donate to relief", "donate", Heart], ["Go home", "home", Waves],
  ];
  const res = all.filter((a) => a[0].toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="overlay" onClick={close}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-12" style={{ padding: "16px 18px", borderBottom: "1px solid var(--border)" }}>
          <Search size={18} className="muted" />
          <input ref={inputRef} className="input" style={{ border: "none", background: "transparent", padding: 0, fontSize: 16 }} placeholder="Search pages and actions…" value={q} onChange={(e) => setQ(e.target.value)} />
          <kbd className="t-xs muted" style={{ border: "1px solid var(--border)", borderRadius: 6, padding: "2px 6px" }}>Esc</kbd>
        </div>
        <div style={{ padding: 8, maxHeight: 360, overflow: "auto" }}>
          {res.length === 0 ? <EmptyState icon={Search} title="No results" sub={`Nothing matches “${q}”.`} compact /> :
            res.map(([label, k, Icon]) => (
              <button key={k} className="menu-item" onClick={() => { go(k); close(); }} style={{ padding: 12 }}>
                <span className="badge badge-blue" style={{ padding: 7, borderRadius: 9 }}><Icon size={15} /></span>
                <span style={{ flex: 1, fontWeight: 600 }}>{label}</span>
                <ChevronRight size={15} className="muted" />
              </button>
            ))}
        </div>
        <div className="flex items-center gap-16" style={{ padding: "10px 16px", borderTop: "1px solid var(--border)", fontSize: 12 }}>
          <span className="muted t-xs flex items-center gap-8"><Command size={12} /> K to open · Esc to close</span>
        </div>
      </div>
    </div>
  );
}

function ChatSupport({ dark }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ me: false, t: "Hi! I'm the SafeZone assistant. Ask me about alerts, reporting or safety." }]);
  const [v, setV] = useState("");
  const send = () => {
    if (!v.trim()) return;
    const mine = v; setMsgs((m) => [...m, { me: true, t: mine }]); setV("");
    setTimeout(() => setMsgs((m) => [...m, { me: false, t: "Thanks — a local responder will see this. For an immediate emergency, tap the red button and call 112." }]), 700);
  };
  return (
    <>
      <button onClick={() => setOpen((o) => !o)} aria-label="Chat support" className="chatbtn"
        style={{ position: "fixed", left: 20, bottom: 20, zIndex: 55, width: 56, height: 56, borderRadius: 18, border: "1px solid var(--border)", background: "var(--elev)", color: "var(--primary)", boxShadow: "var(--shadow-lg)", display: "grid", placeItems: "center" }}>
        {open ? <X size={22} /> : <MessageCircle size={24} />}
      </button>
      {open && (
        <div className="card" style={{ position: "fixed", left: 20, bottom: 88, zIndex: 55, width: "min(340px,calc(100vw - 40px))", overflow: "hidden", animation: "pop .2s ease" }}>
          <div className="flex items-center gap-12" style={{ padding: 14, background: "linear-gradient(135deg,var(--primary),var(--secondary))", color: "#fff" }}>
            <span style={{ width: 34, height: 34, borderRadius: 10, background: "rgba(255,255,255,.2)", display: "grid", placeItems: "center" }}><Waves size={18} /></span>
            <div><strong style={{ fontSize: 14 }}>SafeZone support</strong><div style={{ fontSize: 11, opacity: .85 }}>● Online</div></div>
          </div>
          <div style={{ padding: 14, maxHeight: 280, overflow: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ alignSelf: m.me ? "flex-end" : "flex-start", maxWidth: "85%", padding: "9px 13px", borderRadius: 14, fontSize: 13.5, lineHeight: 1.5,
                background: m.me ? "var(--primary)" : "color-mix(in srgb,var(--ink-2) 12%,transparent)", color: m.me ? "#fff" : "var(--ink)" }}>{m.t}</div>
            ))}
          </div>
          <div className="flex gap-8" style={{ padding: 12, borderTop: "1px solid var(--border)" }}>
            <input className="input" placeholder="Type a message…" value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} />
            <Btn size="sm" onClick={send}><Send size={15} /></Btn>
          </div>
        </div>
      )}
    </>
  );
}

function Footer({ go, pushToast }) {
  const [email, setEmail] = useState("");
  const cols = [
    ["Product", ["Dashboard", "Risk map", "Report", "Academy"]],
    ["Community", ["Feed", "Family safety", "Donate", "Partners"]],
    ["Company", ["About", "Privacy", "Terms", "Contact"]],
  ];
  return (
    <footer style={{ background: "var(--card)", borderTop: "1px solid var(--border)", marginTop: 40 }}>
      <div className="wrap" style={{ padding: "48px 24px 32px" }}>
        <div className="cols-footer">
          <div>
            <div className="flex items-center gap-12"><span className="brand-badge"><Waves size={20} /></span><strong style={{ fontSize: 18 }}>SafeZone Africa</strong></div>
            <p className="muted t-sm mt-16" style={{ maxWidth: 280 }}>Helping communities prepare for, report and respond to floods, storms, wildfires and outbreaks — together.</p>
            <div className="card card-pad mt-24" style={{ borderLeft: "4px solid var(--danger)", padding: 16 }}>
              <div className="flex items-center gap-8" style={{ fontWeight: 700, fontSize: 14 }}><Phone size={15} color="var(--danger)" /> Emergency contacts</div>
              <div className="muted t-sm mt-8">Emergency 112 · NADMO 0299 935 983 · Ambulance 193</div>
            </div>
          </div>
          {cols.map(([h, links]) => (
            <div key={h}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>{h}</div>
              {links.map((l) => <button key={l} className="navlink" style={{ display: "block", padding: "6px 0", width: "100%", textAlign: "left", background: "none" }} onClick={() => pushToast(l)}>{l}</button>)}
            </div>
          ))}
        </div>
        <div className="card card-pad mt-40" style={{ marginTop: 40, display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", justifyContent: "space-between" }}>
          <div><strong>Get district alerts by email</strong><div className="muted t-sm">One short message when your area's risk changes.</div></div>
          <div className="flex gap-8" style={{ flex: 1, minWidth: 260, maxWidth: 420 }}>
            <input className="input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Btn onClick={() => { if (email) { pushToast("Subscribed to alerts"); setEmail(""); } }}>Subscribe</Btn>
          </div>
        </div>
        <div className="flex items-center justify-between mt-40" style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid var(--border)", flexWrap: "wrap", gap: 12 }}>
          <span className="muted t-sm">© 2026 SafeZone Africa. Built for resilient communities.</span>
          <div className="flex gap-8">
            {[Users, MessageCircle, Send, Heart].map((Icon, i) => (
              <button key={i} className="navlink" onClick={() => pushToast("Social link")} style={{ padding: 8 }}><Icon size={16} /></button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
