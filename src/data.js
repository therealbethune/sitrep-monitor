// ============================================
// SITREP MONITOR — Mock Data Layer
// US-Iran Theater Command Dashboard
// ============================================

// All data is SIMULATED for demonstration purposes

export const THREAT_LEVELS = {
  ALPHA: { label: 'ALPHA', desc: 'Normal readiness — low threat', color: '#10b981' },
  BRAVO: { label: 'BRAVO', desc: 'Increased readiness — elevated threat', color: '#3b82f6' },
  CHARLIE: { label: 'CHARLIE', desc: 'High readiness — significant threat of hostile action', color: '#f59e0b' },
  DELTA: { label: 'DELTA', desc: 'Maximum readiness — imminent or ongoing hostile action', color: '#ef4444' },
};

export const currentThreatLevel = THREAT_LEVELS.DELTA;

// Dashboard Metrics
export const dashboardMetrics = [
  {
    id: 'ops', title: 'Active Operations', value: 14,
    badge: '+2', badgeType: 'up', subtitle: 'Across CENTCOM AOR',
    barPercent: 70, barColor: '#00f0ff',
    sparkline: [30, 45, 38, 52, 60, 55, 68, 72, 63, 78, 85, 70]
  },
  {
    id: 'personnel', title: 'Personnel Deployed', value: 45200,
    badge: '+1.2K', badgeType: 'up', subtitle: 'Theater total',
    barPercent: 62, barColor: '#3b82f6',
    sparkline: [40, 42, 44, 43, 45, 48, 50, 52, 51, 53, 55, 54]
  },
  {
    id: 'naval', title: 'Naval Assets', value: 38,
    badge: 'STABLE', badgeType: 'neutral', subtitle: '5th Fleet AO',
    barPercent: 85, barColor: '#8b5cf6',
    sparkline: [35, 36, 38, 37, 38, 39, 38, 38, 37, 38, 39, 38]
  },
  {
    id: 'sorties', title: 'Air Sorties (24h)', value: 127,
    badge: '+18', badgeType: 'up', subtitle: 'ISR & Combat Air Patrol',
    barPercent: 78, barColor: '#f59e0b',
    sparkline: [80, 95, 110, 100, 105, 115, 120, 108, 130, 118, 125, 127]
  },
];

// Status Overview Items
export const statusItems = [
  { title: 'Strait of Hormuz', desc: 'Restricted transit — IRGCN activity', status: 'red' },
  { title: 'Cyber Defense', desc: 'Elevated attacks on infrastructure', status: 'amber' },
  { title: 'Allied Coordination', desc: 'UK/FR/AU assets integrated', status: 'green' },
  { title: 'Air Defense Network', desc: 'Patriot/THAAD batteries active', status: 'green' },
  { title: 'SIGINT Coverage', desc: 'Full spectrum monitoring active', status: 'green' },
  { title: 'Proxy Activity', desc: 'Increased militia movements in Iraq', status: 'red' },
  { title: 'Diplomatic Channel', desc: 'Back-channel communications ongoing', status: 'blue' },
  { title: 'Supply Lines', desc: 'All LOCs operational', status: 'green' },
];

// Ticker messages
export const tickerMessages = [
  '⚡ FLASH — USS Eisenhower CSG repositioned to Arabian Sea  ●  ',
  '🔴 CENTCOM SITREP: IRGCN fast boats conducting aggressive maneuvers near Strait of Hormuz  ●  ',
  '🟡 SIGINT intercept: Iranian MRBM units on heightened alert  ●  ',
  '🟢 DIPLOMATIC: Swiss intermediary channel remains active for de-escalation  ●  ',
  '⚡ COMMS: Iranian GPS jamming activity detected in Gulf of Oman  ●  ',
  '🔴 WARNING: Increased Hezbollah rocket inventory at Lebanese border positions  ●  ',
  '🟡 CYBER: DDoS attacks against US financial sector attributed to Iranian APT group  ●  ',
  '🟢 NATO: Allied air policing reinforcements arrived at Al Udeid  ●  ',
  '⚡ INTEL: Satellite imagery confirms new IRGC tunnel construction near Natanz  ●  ',
  '🟡 ENERGY: Oil futures spiked 4.2% following tanker incident in Gulf of Oman  ●  ',
];

// Map Data
export const mapMarkers = [
  // US Bases
  { lat: 25.19, lng: 51.565, type: 'us-base', name: 'Al Udeid Air Base', detail: 'CENTCOM Forward HQ — Qatar', icon: '🏛️', side: 'friendly' },
  { lat: 26.27, lng: 50.65, type: 'us-base', name: 'Naval Support Activity Bahrain', detail: 'US 5th Fleet HQ — Bahrain', icon: '⚓', side: 'friendly' },
  { lat: 29.0, lng: 48.0, type: 'us-base', name: 'Camp Arifjan', detail: 'US Army Base — Kuwait', icon: '🏛️', side: 'friendly' },
  { lat: 24.25, lng: 54.65, type: 'us-base', name: 'Al Dhafra Air Base', detail: 'USAF Operations — UAE', icon: '✈️', side: 'friendly' },
  { lat: 11.55, lng: 43.15, type: 'us-base', name: 'Camp Lemonnier', detail: 'AFRICOM Forward — Djibouti', icon: '🏛️', side: 'friendly' },
  { lat: 21.43, lng: 39.17, type: 'us-base', name: 'Prince Sultan Air Base', detail: 'USAF Operations — Saudi Arabia', icon: '✈️', side: 'friendly' },
  { lat: 29.01, lng: 48.08, type: 'us-base', name: 'Port Shuaiba', detail: 'US Logistics Facility — Kuwait (4 KIA Mar 1)', icon: '🏛️', side: 'friendly' },

  // US Naval
  { lat: 23.5, lng: 60.0, type: 'us-naval', name: 'USS Eisenhower CSG', detail: 'Carrier Strike Group — Arabian Sea', icon: '🚢', side: 'friendly' },
  { lat: 26.0, lng: 53.5, type: 'us-naval', name: 'USS Bataan ARG', detail: 'Amphibious Ready Group — Persian Gulf', icon: '🚢', side: 'friendly' },
  { lat: 12.5, lng: 44.0, type: 'us-naval', name: 'USS Mason (DDG-87)', detail: 'Destroyer — Bab el-Mandeb', icon: '🚢', side: 'friendly' },

  // Iranian Military
  { lat: 35.7, lng: 51.4, type: 'iran-mil', name: 'Tehran — IRGC HQ', detail: 'Supreme National Security Council — STRUCK', icon: '🎯', side: 'hostile' },
  { lat: 32.65, lng: 51.68, type: 'iran-mil', name: 'Isfahan — Missile Complex', detail: 'MRBM Production & Storage — STRUCK', icon: '🚀', side: 'hostile' },
  { lat: 27.15, lng: 56.27, type: 'iran-mil', name: 'Bandar Abbas Naval Base', detail: 'IRIN HQ — Fleet destroyed in-port — STRUCK', icon: '⚓', side: 'hostile' },
  { lat: 36.25, lng: 59.6, type: 'iran-mil', name: 'Mashhad Air Base', detail: 'IRIAF Fighter Wing — STRUCK', icon: '✈️', side: 'hostile' },
  { lat: 33.42, lng: 48.35, type: 'iran-mil', name: 'Khorramabad — IRGC Base', detail: 'Aerospace Force — Ballistic Missiles — STRUCK', icon: '🚀', side: 'hostile' },
  { lat: 30.28, lng: 48.3, type: 'iran-mil', name: 'Abadan — IRGCN', detail: 'Naval fast boat squadron — STRUCK', icon: '⚓', side: 'hostile' },
  { lat: 25.73, lng: 57.79, type: 'iran-mil', name: 'Jask — Naval/Missile', detail: 'Anti-ship missile battery — STRUCK', icon: '🚀', side: 'hostile' },
  { lat: 25.38, lng: 57.78, type: 'iran-mil', name: 'Konarak Drone Base', detail: 'Drone storage & airstrip — STRUCK', icon: '🛩️', side: 'hostile' },
  { lat: 35.51, lng: 51.67, type: 'iran-mil', name: 'Parchin Military Complex', detail: 'Weapons testing facility NE Tehran — STRUCK', icon: '🎯', side: 'hostile' },
  { lat: 35.65, lng: 51.53, type: 'iran-mil', name: 'Khojir Missile Complex', detail: 'Missile production — Hajarabad — STRUCK', icon: '🚀', side: 'hostile' },

  // Nuclear Sites
  { lat: 33.72, lng: 51.73, type: 'iran-nuclear', name: 'Natanz', detail: 'Uranium enrichment — centrifuge facility — STRUCK', icon: '☢️', side: 'hostile' },
  { lat: 34.37, lng: 49.24, type: 'iran-nuclear', name: 'Arak', detail: 'Heavy water reactor — STRUCK', icon: '☢️', side: 'hostile' },
  { lat: 28.99, lng: 51.57, type: 'iran-nuclear', name: 'Bushehr', detail: 'Nuclear power plant', icon: '☢️', side: 'hostile' },
  { lat: 31.95, lng: 51.41, type: 'iran-nuclear', name: 'Fordow', detail: 'Underground enrichment — B-2 strikes — STRUCK', icon: '☢️', side: 'hostile' },

  // Contested Zones
  { lat: 26.56, lng: 56.25, type: 'contested', name: 'Strait of Hormuz', detail: 'Critical chokepoint — IRGCN mines & patrols', icon: '⚠️', side: 'contested' },
  { lat: 12.7, lng: 43.3, type: 'contested', name: 'Bab el-Mandeb', detail: 'Houthi ASCM & drone threat to shipping', icon: '⚠️', side: 'contested' },
];

// Major Cities
export const majorCities = [
  { lat: 35.69, lng: 51.39, name: 'Tehran', country: 'Iran', population: '9.0M', isCapital: true },
  { lat: 32.65, lng: 51.68, name: 'Isfahan', country: 'Iran', population: '2.2M' },
  { lat: 29.59, lng: 52.58, name: 'Shiraz', country: 'Iran', population: '1.9M' },
  { lat: 38.08, lng: 46.29, name: 'Tabriz', country: 'Iran', population: '1.7M' },
  { lat: 36.30, lng: 59.60, name: 'Mashhad', country: 'Iran', population: '3.3M' },
  { lat: 34.80, lng: 48.51, name: 'Hamadan', country: 'Iran', population: '0.6M' },
  { lat: 34.31, lng: 47.07, name: 'Kermanshah', country: 'Iran', population: '1.0M' },
  { lat: 34.64, lng: 50.88, name: 'Qom', country: 'Iran', population: '1.3M' },
  { lat: 35.84, lng: 50.97, name: 'Karaj', country: 'Iran', population: '1.6M' },
  { lat: 26.55, lng: 56.27, name: 'Bandar Abbas', country: 'Iran', population: '0.5M' },
  { lat: 27.18, lng: 56.28, name: 'Minab', country: 'Iran', population: '0.1M' },
  { lat: 33.34, lng: 44.40, name: 'Baghdad', country: 'Iraq', population: '8.1M' },
  { lat: 29.37, lng: 47.98, name: 'Kuwait City', country: 'Kuwait', population: '2.4M' },
  { lat: 26.07, lng: 50.56, name: 'Manama', country: 'Bahrain', population: '0.2M' },
  { lat: 25.29, lng: 51.53, name: 'Doha', country: 'Qatar', population: '1.2M' },
  { lat: 24.45, lng: 54.65, name: 'Abu Dhabi', country: 'UAE', population: '1.5M' },
  { lat: 24.47, lng: 39.61, name: 'Medina', country: 'Saudi Arabia', population: '1.5M' },
  { lat: 21.54, lng: 39.17, name: 'Jeddah', country: 'Saudi Arabia', population: '4.1M' },
  { lat: 24.71, lng: 46.68, name: 'Riyadh', country: 'Saudi Arabia', population: '7.7M' },
];

// Known Targets — Strike Data from Operation Epic Fury / Roaring Lion
export const targetData = [
  { lat: 35.70, lng: 51.42, name: 'Khamenei Compound', city: 'Tehran', strikes: 12, status: 'destroyed', type: 'leadership', detail: 'Supreme Leader residence — KIA Feb 28' },
  { lat: 35.72, lng: 51.38, name: 'Presidential Palace', city: 'Tehran', strikes: 4, status: 'destroyed', type: 'leadership', detail: 'Presidential complex — leveled' },
  { lat: 35.68, lng: 51.43, name: 'SNSC Offices', city: 'Tehran', strikes: 3, status: 'destroyed', type: 'leadership', detail: 'National Security Council HQ' },
  { lat: 35.74, lng: 51.45, name: 'IRGC 8th Basij Base', city: 'Tehran', strikes: 2, status: 'destroyed', type: 'military', detail: 'Beheshti Resistance Regional Base' },
  { lat: 35.67, lng: 51.36, name: 'IRGC 14th Basij Base', city: 'Tehran', strikes: 2, status: 'destroyed', type: 'military', detail: 'Mahalati Resistance Regional Base' },
  { lat: 35.73, lng: 51.31, name: 'Mehrabad Airport', city: 'Tehran', strikes: 6, status: 'destroyed', type: 'infrastructure', detail: 'Military section of airport struck' },
  { lat: 35.51, lng: 51.67, name: 'Parchin Military Base', city: 'Tehran', strikes: 8, status: 'destroyed', type: 'military', detail: 'Weapons testing & development' },
  { lat: 35.65, lng: 51.53, name: 'Khojir Missile Complex', city: 'Tehran', strikes: 10, status: 'destroyed', type: 'missile', detail: 'Underground missile production' },
  { lat: 32.65, lng: 51.70, name: 'Isfahan Missile Facility', city: 'Isfahan', strikes: 14, status: 'destroyed', type: 'missile', detail: 'MRBM production & storage complex' },
  { lat: 32.62, lng: 51.66, name: 'Isfahan Nuclear Site', city: 'Isfahan', strikes: 6, status: 'destroyed', type: 'nuclear', detail: 'UCF nuclear conversion facility' },
  { lat: 35.83, lng: 50.95, name: 'Karaj Military Sites', city: 'Karaj', strikes: 4, status: 'destroyed', type: 'military', detail: 'Multiple military installations' },
  { lat: 34.32, lng: 47.06, name: 'Kermanshah IRGC Base', city: 'Kermanshah', strikes: 5, status: 'destroyed', type: 'military', detail: 'IRGC ground forces & Cyber Police' },
  { lat: 34.64, lng: 50.88, name: 'Qom Military HQ', city: 'Qom', strikes: 3, status: 'destroyed', type: 'military', detail: 'Military headquarters complex' },
  { lat: 38.06, lng: 46.30, name: 'Tabriz Police Building', city: 'Tabriz', strikes: 2, status: 'destroyed', type: 'military', detail: 'Police & military compound' },
  { lat: 29.54, lng: 52.59, name: 'Shiraz Air Base', city: 'Shiraz', strikes: 8, status: 'destroyed', type: 'airbase', detail: 'IRIAF 7th Tactical Fighter Base' },
  { lat: 27.18, lng: 56.28, name: 'Minab Area Strike', city: 'Minab', strikes: 3, status: 'destroyed', type: 'military', detail: 'IRGC base near residential area' },
  { lat: 27.15, lng: 56.27, name: 'Bandar Abbas Naval', city: 'Bandar Abbas', strikes: 18, status: 'destroyed', type: 'naval', detail: 'IRIN main fleet destroyed in-port' },
  { lat: 25.38, lng: 57.78, name: 'Konarak Drone Base', city: 'Konarak', strikes: 4, status: 'destroyed', type: 'airbase', detail: 'Shahed-136 storage & launch site' },
  { lat: 33.72, lng: 51.73, name: 'Natanz Enrichment', city: 'Natanz', strikes: 12, status: 'destroyed', type: 'nuclear', detail: 'Main centrifuge halls — B-2 strikes' },
  { lat: 31.95, lng: 51.41, name: 'Fordow Underground', city: 'Fordow', strikes: 8, status: 'damaged', type: 'nuclear', detail: 'Hardened underground facility — B-2 GBU-57' },
  { lat: 34.37, lng: 49.24, name: 'Arak Heavy Water', city: 'Arak', strikes: 4, status: 'destroyed', type: 'nuclear', detail: 'IR-40 heavy water reactor' },
  { lat: 33.35, lng: 47.16, name: 'Mehran Border HQ', city: 'Mehran', strikes: 2, status: 'destroyed', type: 'military', detail: 'Border regiment headquarters' },
  { lat: 25.73, lng: 57.79, name: 'Jask ASCM Battery', city: 'Jask', strikes: 6, status: 'destroyed', type: 'missile', detail: 'Anti-ship cruise missile site' },
  { lat: 36.25, lng: 59.61, name: 'Mashhad Air Base', city: 'Mashhad', strikes: 5, status: 'destroyed', type: 'airbase', detail: 'IRIAF fighter wing — F-4/F-5 destroyed' },
];

// Timeline Events
export const timelineEvents = [
  {
    id: 1, time: '2026-03-05T18:30:00Z', category: 'military',
    title: 'IRGCN Fast Boats Conduct Aggressive Approach',
    desc: 'Three IRGC Navy fast attack craft approached within 500 yards of USS Bataan in the Persian Gulf. US vessels issued verbal warnings and deployed defensive measures. IRGCN boats withdrew after 20 minutes.',
  },
  {
    id: 2, time: '2026-03-05T16:45:00Z', category: 'cyber',
    title: 'Iranian APT Group Targets US Energy Infrastructure',
    desc: 'APT33 (Elfin) launched coordinated spear-phishing campaign against 12 US energy companies. CISA issued emergency directive. No successful breaches confirmed.',
  },
  {
    id: 3, time: '2026-03-05T14:20:00Z', category: 'diplomatic',
    title: 'Swiss Back-Channel Talks Continue in Geneva',
    desc: 'Second round of indirect negotiations through Swiss intermediary. Focus on de-escalation framework and prisoner exchange. Sources describe talks as "constructive but fragile."',
  },
  {
    id: 4, time: '2026-03-05T11:00:00Z', category: 'military',
    title: 'USS Eisenhower CSG Repositions to Arabian Sea',
    desc: 'Carrier Strike Group 2, led by USS Eisenhower (CVN-69), completed transit through Suez Canal and repositioned to northern Arabian Sea. Air wing commenced round-the-clock ISR operations.',
  },
  {
    id: 5, time: '2026-03-05T08:15:00Z', category: 'economic',
    title: 'Oil Futures Surge on Hormuz Tensions',
    desc: 'Brent crude futures jumped 4.2% to $112.80/bbl following overnight fast boat incident. WTI rose 3.8%. Energy analysts warn of potential $130+ if shipping disrupted.',
  },
  {
    id: 6, time: '2026-03-04T22:00:00Z', category: 'military',
    title: 'Patriot Battery Deployed to Eastern Saudi Arabia',
    desc: 'Additional MIM-104 Patriot PAC-3 battery positioned near Dhahran to bolster air defense coverage. THAAD battery remains operational at UAE location.',
  },
  {
    id: 7, time: '2026-03-04T19:30:00Z', category: 'cyber',
    title: 'DDoS Attacks Hit US Financial Institutions',
    desc: 'Distributed denial-of-service attacks targeted major US banks, temporarily disrupting online services for ~2 hours. NSA attributes to Iranian cyber units with moderate confidence.',
  },
  {
    id: 8, time: '2026-03-04T15:00:00Z', category: 'diplomatic',
    title: 'UN Security Council Emergency Session Called',
    desc: 'France and UK jointly requested emergency UNSC session on Gulf tensions. Russia signaled opposition to additional sanctions. China urged "restraint from all parties."',
  },
  {
    id: 9, time: '2026-03-04T10:00:00Z', category: 'military',
    title: 'Satellite Imagery: New IRGC Tunnel Construction',
    desc: 'NRO satellite imagery reveals accelerated tunnel construction near Natanz enrichment facility. Assessed to be hardened storage for advanced centrifuge components.',
  },
  {
    id: 10, time: '2026-03-03T20:00:00Z', category: 'economic',
    title: 'EU Activates Emergency Energy Protocols',
    desc: 'European Commission activated emergency energy supply protocols. Strategic petroleum reserves authorized for release. LNG shipments from US increased by 15%.',
  },
  {
    id: 11, time: '2026-03-03T14:00:00Z', category: 'military',
    title: 'B-52 Stratofortress Deployment to Diego Garcia',
    desc: 'Two B-52H bombers from 5th Bomb Wing deployed to Diego Garcia. Signals strategic deterrence posture and deep-strike capability in theater.',
  },
  {
    id: 12, time: '2026-03-03T08:00:00Z', category: 'diplomatic',
    title: 'GCC Foreign Ministers Emergency Meeting',
    desc: 'Gulf Cooperation Council foreign ministers convened in Riyadh. Joint statement called for diplomatic resolution and announced coordinated defense measures.',
  },
];

// Intel Feed
export const intelReports = [
  {
    id: 1, priority: 'FLASH', timestamp: '2026-03-05T18:45:00Z',
    title: 'IRGCN Aggressive Maneuvers — Strait of Hormuz',
    body: 'Multiple fast boats from IRGC Navy conducted close-proximity harassment of US naval vessels transiting Strait of Hormuz. USS Bataan ARG issued radio warnings on Bridge-to-Bridge Channel 16. Boats withdrew after deployment of warning flares.',
    source: 'NAVCENT', category: 'military',
    newsUrl: 'https://www.reuters.com/world/middle-east/',
    newsLabel: 'Reuters: Middle East',
  },
  {
    id: 2, priority: 'FLASH', timestamp: '2026-03-05T17:30:00Z',
    title: 'Iranian MRBM Units on Elevated Alert',
    body: 'SIGINT intercepts indicate IRGC Aerospace Force medium-range ballistic missile units near Isfahan have elevated readiness status. TEL vehicles observed dispersing from garrison positions per satellite imagery.',
    source: 'NSA/NRO', category: 'military',
    newsUrl: 'https://www.aljazeera.com/tag/iran/',
    newsLabel: 'Al Jazeera: Iran',
  },
  {
    id: 3, priority: 'IMMEDIATE', timestamp: '2026-03-05T16:00:00Z',
    title: 'Cyber Attack Attribution — APT33',
    body: 'NSA Cyber Command has attributed the coordinated spear-phishing campaign against US energy infrastructure to APT33 (Elfin), an IRGC-affiliated cyber unit. Attack vector utilized compromised supply chain vendor credentials.',
    source: 'CYBERCOM', category: 'cyber',
    newsUrl: 'https://www.bbc.com/news/topics/cg41ylwvggnt',
    newsLabel: 'BBC: Iran',
  },
  {
    id: 4, priority: 'IMMEDIATE', timestamp: '2026-03-05T14:30:00Z',
    title: 'Houthi Anti-Ship Missile Inventory Assessment',
    body: 'Updated intelligence assessment indicates Ansar Allah (Houthi) forces maintain 120+ anti-ship cruise missiles and UAVs capable of targeting Red Sea commercial shipping. Iran-supplied C-802 variants identified.',
    source: 'DIA', category: 'military',
    newsUrl: 'https://apnews.com/hub/iran',
    newsLabel: 'AP News: Iran',
  },
  {
    id: 5, priority: 'PRIORITY', timestamp: '2026-03-05T12:00:00Z',
    title: 'Swiss Channel — De-escalation Framework Discussed',
    body: 'Swiss MFA reports "constructive exchange" in second round of indirect talks. Iran presented preconditions including sanctions relief timeline. US position focuses on nuclear compliance verification.',
    source: 'STATE/INR', category: 'diplomatic',
    newsUrl: 'https://www.reuters.com/world/middle-east/',
    newsLabel: 'Reuters: Diplomacy',
  },
  {
    id: 6, priority: 'PRIORITY', timestamp: '2026-03-05T10:00:00Z',
    title: 'Regional Proxy Force Movements — Iraq',
    body: 'Iraqi intelligence reports increased movement of Iran-aligned Popular Mobilization Forces (PMF) near Al-Asad Air Base. Two Kata\'ib Hezbollah convoy movements detected overnight.',
    source: 'HUMINT/ISR', category: 'military',
    newsUrl: 'https://www.aljazeera.com/tag/iraq/',
    newsLabel: 'Al Jazeera: Iraq',
  },
  {
    id: 7, priority: 'ROUTINE', timestamp: '2026-03-05T08:00:00Z',
    title: 'Allied Force Integration Update',
    body: 'Royal Navy HMS Diamond (D34) joined Combined Maritime Forces Task Force 152 in Arabian Gulf. French Navy frigate FS Languedoc operating in support of CTF-150 counter-terrorism mission.',
    source: 'CMF', category: 'military',
    newsUrl: 'https://www.bbc.com/news/topics/c302m85q5ljt',
    newsLabel: 'BBC: Defence',
  },
  {
    id: 8, priority: 'ROUTINE', timestamp: '2026-03-05T06:00:00Z',
    title: 'Energy Market Impact Assessment',
    body: 'IEA emergency report forecasts potential 2.5M bbl/day supply disruption if Strait of Hormuz closure occurs. Strategic reserves across OECD nations provide ~90 days buffer at current consumption rates.',
    source: 'COMMERCE', category: 'economic',
    newsUrl: 'https://www.cnbc.com/oil/',
    newsLabel: 'CNBC: Oil Markets',
  },
  {
    id: 9, priority: 'PRIORITY', timestamp: '2026-03-04T22:00:00Z',
    title: 'Iranian Air Defense Radar Emissions Surge',
    body: 'Electronic intelligence indicates 40% increase in Iranian integrated air defense system (IADS) radar emissions over past 48 hours. SA-20 (S-300PMU2) and Bavar-373 systems active across western Iran.',
    source: 'NSA/ELINT', category: 'military',
    newsUrl: 'https://www.janes.com/defence-news',
    newsLabel: "Janes: Defence Intel",
  },
  {
    id: 10, priority: 'IMMEDIATE', timestamp: '2026-03-04T20:00:00Z',
    title: 'GPS Jamming Detected — Gulf of Oman',
    body: 'Multiple commercial vessels report GPS signal interference in Gulf of Oman. Jamming source assessed to originate from Iranian coastal sites near Jask. Commercial shipping advised alternate navigation methods.',
    source: 'NAVCENT', category: 'military',
    newsUrl: 'https://gcaptain.com/',
    newsLabel: 'gCaptain: Maritime',
  },
];

// Force Disposition
export const forceData = {
  us: {
    country: 'United States',
    flag: '🇺🇸',
    categories: [
      { name: 'Ground Forces', icon: '🪖', count: '45,200', maxCount: 100000, value: 45200, bgColor: 'var(--blue-dim)' },
      { name: 'Naval Assets', icon: '🚢', count: '38 vessels', maxCount: 60, value: 38, bgColor: 'var(--blue-dim)' },
      { name: 'Air Force', icon: '✈️', count: '280+ aircraft', maxCount: 400, value: 280, bgColor: 'var(--blue-dim)' },
      { name: 'Missile Defense', icon: '🛡️', count: '12 batteries', maxCount: 20, value: 12, bgColor: 'var(--blue-dim)' },
      { name: 'Cyber Units', icon: '💻', count: '6,800 operators', maxCount: 10000, value: 6800, bgColor: 'var(--blue-dim)' },
      { name: 'Special Operations', icon: '🎯', count: 'Classified', maxCount: 100, value: 85, bgColor: 'var(--blue-dim)' },
    ],
  },
  iran: {
    country: 'Iran',
    flag: '🇮🇷',
    categories: [
      { name: 'Ground Forces (IRGC + Artesh)', icon: '🪖', count: '610,000', maxCount: 1000000, value: 610000, bgColor: 'var(--red-dim)' },
      { name: 'Naval Forces (IRIN + IRGCN)', icon: '🚢', count: '398 vessels', maxCount: 500, value: 398, bgColor: 'var(--red-dim)' },
      { name: 'Air Force (IRIAF)', icon: '✈️', count: '312 aircraft', maxCount: 400, value: 312, bgColor: 'var(--red-dim)' },
      { name: 'Ballistic Missiles', icon: '🚀', count: '3,000+ missiles', maxCount: 5000, value: 3000, bgColor: 'var(--red-dim)' },
      { name: 'Cyber Army', icon: '💻', count: '~10,000 operators', maxCount: 15000, value: 10000, bgColor: 'var(--red-dim)' },
      { name: 'Proxy Forces', icon: '👥', count: '~200,000', maxCount: 300000, value: 200000, bgColor: 'var(--red-dim)' },
    ],
  },
  comparison: [
    { label: 'Total Personnel', us: '45.2K', iran: '610K' },
    { label: 'Naval Vessels', us: '38', iran: '398' },
    { label: 'Aircraft', us: '280+', iran: '312' },
    { label: 'Missile Systems', us: '12 bty', iran: '3,000+' },
    { label: 'Tech Advantage', us: '★★★★★', iran: '★★☆☆☆' },
  ],
};

// Economic Data — Prices accurate as of March 5-6, 2026
export const economicData = {
  oilPrice: {
    current: 84.06,
    change: '+1.8%',
    direction: 'up',
    history: [
      68.5, 69.2, 70.1, 71.8, 72.4, 73.0, 72.5, 74.1, 75.8, 76.2,
      77.5, 78.3, 79.1, 80.4, 81.2, 82.0, 82.7, 83.1, 83.5, 84.06
    ],
  },
  sanctions: [
    { name: 'Central Bank (CBI)', pct: 98 },
    { name: 'Oil Exports', pct: 92 },
    { name: 'SWIFT Access', pct: 95 },
    { name: 'Metals & Mining', pct: 78 },
    { name: 'Technology Transfer', pct: 88 },
    { name: 'Shipping & Insurance', pct: 85 },
  ],
  shippingRoutes: [
    { name: 'Strait of Hormuz', status: 'red', statusText: 'RESTRICTED', detail: 'IRGCN mines — convoy only' },
    { name: 'Bab el-Mandeb', status: 'amber', statusText: 'CAUTION', detail: 'Houthi ASCM threat active' },
    { name: 'Suez Canal', status: 'green', statusText: 'OPEN', detail: 'Normal operations' },
    { name: 'Gulf of Oman', status: 'amber', statusText: 'CAUTION', detail: 'GPS jamming reported' },
    { name: 'Arabian Sea LOC', status: 'green', statusText: 'OPEN', detail: 'CSG providing overwatch' },
  ],
  currencies: [
    { name: 'Iranian Rial (IRR)', rate: '548,000 / USD', change: '-12.3%', direction: 'down' },
    { name: 'Iraqi Dinar (IQD)', rate: '1,470 / USD', change: '-2.1%', direction: 'down' },
    { name: 'Saudi Riyal (SAR)', rate: '3.75 / USD', change: '+0.0%', direction: 'neutral' },
  ],
  tradeDisruption: {
    dailyOilFlow: '17.2M bbl/day',
    atRisk: '21%',
    globalTradeImpact: '$4.8B/day',
    insurancePremiumIncrease: '+340%',
  },
};

// Market Ticker — Real-time prices as of March 5-6, 2026
export const marketTicker = [
  { symbol: 'DJIA', name: 'Dow Jones', value: '47,954.74', change: '-784.00', changePct: '-1.61%', direction: 'down' },
  { symbol: 'S&P 500', name: 'S&P 500', value: '6,830.71', change: '-38.40', changePct: '-0.56%', direction: 'down' },
  { symbol: 'NASDAQ', name: 'Nasdaq', value: '22,748.99', change: '-59.16', changePct: '-0.26%', direction: 'down' },
  { symbol: 'BRN', name: 'Brent Crude', value: '$84.06', change: '+1.48', changePct: '+1.80%', direction: 'up' },
  { symbol: 'WTI', name: 'WTI Crude', value: '$78.83', change: '-2.18', changePct: '-2.68%', direction: 'down' },
  { symbol: 'XAU', name: 'Gold', value: '$5,081.63', change: '+12.40', changePct: '+0.24%', direction: 'up' },
  { symbol: 'NG', name: 'Natural Gas', value: '$3.003', change: '-0.025', changePct: '-0.83%', direction: 'down' },
  { symbol: 'DXY', name: 'US Dollar', value: '103.85', change: '+0.32', changePct: '+0.31%', direction: 'up' },
  { symbol: 'VIX', name: 'VIX Fear', value: '24.87', change: '+3.41', changePct: '+15.9%', direction: 'up' },
];

// Risk Assessment
export const riskData = {
  matrix: [
    // [row (impact 5=top), col (likelihood 1=left), label, category]
    { row: 5, col: 4, label: 'Strait Closure', category: 'military' },
    { row: 5, col: 2, label: 'Nuclear Strike', category: 'military' },
    { row: 4, col: 4, label: 'Missile Attack', category: 'military' },
    { row: 4, col: 3, label: 'Oil Crisis', category: 'economic' },
    { row: 3, col: 5, label: 'Cyber Attack', category: 'cyber' },
    { row: 3, col: 4, label: 'Proxy Escalation', category: 'military' },
    { row: 4, col: 2, label: 'Regional War', category: 'military' },
    { row: 2, col: 4, label: 'Shipping Disruption', category: 'economic' },
    { row: 3, col: 3, label: 'Humanitarian Crisis', category: 'humanitarian' },
    { row: 2, col: 3, label: 'Alliance Fracture', category: 'diplomatic' },
    { row: 1, col: 2, label: 'Nuclear Accord', category: 'diplomatic' },
  ],
  scenarios: [
    {
      title: 'Full Strait of Hormuz Closure',
      probability: 'high',
      probPct: '35%',
      desc: 'Iran deploys sea mines and ASCM batteries to block the Strait. 21% of global oil transits disrupted. Oil could spike to $150+ per barrel.',
      impact: 'CATASTROPHIC — Global economic disruption',
    },
    {
      title: 'Coordinated Proxy Attack',
      probability: 'high',
      probPct: '45%',
      desc: 'Simultaneous attacks by Hezbollah, PMF, and Houthi forces against US assets and regional allies. Multi-front escalation.',
      impact: 'SEVERE — Multi-theater conflict',
    },
    {
      title: 'Iranian Ballistic Missile Salvo',
      probability: 'medium',
      probPct: '25%',
      desc: 'IRGC Aerospace Force launches MRBM/SRBM salvo against US bases in Gulf states. Patriot/THAAD intercept capability tested.',
      impact: 'CRITICAL — Direct conflict escalation',
    },
    {
      title: 'Large-Scale Cyber Operation',
      probability: 'high',
      probPct: '55%',
      desc: 'Coordinated attack on US critical infrastructure — energy grid, financial systems, transportation. Potential physical damage via ICS/SCADA exploitation.',
      impact: 'MAJOR — Homeland impact',
    },
    {
      title: 'Diplomatic Resolution',
      probability: 'low',
      probPct: '15%',
      desc: 'Swiss-mediated back-channel produces de-escalation framework. Phased sanctions relief in exchange for verified nuclear compliance and proxy restraint.',
      impact: 'POSITIVE — Crisis off-ramp',
    },
    {
      title: 'Nuclear Breakout Attempt',
      probability: 'low',
      probPct: '10%',
      desc: 'Iran accelerates enrichment to weapons-grade at Fordow. IAEA inspectors expelled. International coalition faces decision on military prevention.',
      impact: 'EXTREME — Global crisis',
    },
  ],
};

// Utility: Generate a random intel update (for simulated live feed)
export function generateRandomIntel() {
  const titles = [
    'Satellite Update: IRGC Vehicle Movement Detected',
    'Maritime Advisory: Suspicious Vessel Track in Gulf',
    'COMINT: Iranian Military Communications Spike',
    'Ally Intelligence Sharing: UK GCHQ Assessment',
    'Border Monitoring: Iraq-Iran Crossing Activity',
    'Air Track: Unidentified Drone Activity Over Gulf',
    'OSINT: Iranian State Media Escalatory Rhetoric',
    'Logistics: Prepositioned Stocks Verification Complete',
  ];
  const bodies = [
    'Updated intelligence indicates continued military preparations along the western Iranian border. Additional assets being repositioned from interior garrisons.',
    'Maritime patrol aircraft detected suspicious vessel exhibiting behavior consistent with mine-laying operations in approaches to Strait of Hormuz.',
    'Significant increase in encrypted IRGC communications observed over past 6 hours. Pattern analysis suggests coordination between ground and naval forces.',
    'UK signals intelligence assessment shared via Five Eyes: Iranian cyber capabilities may include destructive malware targeting energy infrastructure.',
    'Increased vehicle and personnel traffic observed at Mehran border crossing. Pattern consistent with IRGC Quds Force logistics support to PMF units.',
    'Multiple low-altitude radar returns consistent with small UAV operations detected over northern Gulf of Oman. Origin point assessed as Iranian coastal area.',
    'Iranian state television broadcast featuring IRGC commander warning of "devastating response" to any US aggression. Assessed as strategic messaging.',
    'CENTCOM J4 confirms verification of prepositioned war reserves at Qatar, Kuwait, and Bahrain storage sites. All material accounted for and serviceable.',
  ];
  const newsUrls = [
    { url: 'https://www.reuters.com/world/middle-east/', label: 'Reuters' },
    { url: 'https://www.aljazeera.com/tag/iran/', label: 'Al Jazeera' },
    { url: 'https://www.bbc.com/news/topics/cg41ylwvggnt', label: 'BBC' },
    { url: 'https://apnews.com/hub/iran', label: 'AP News' },
    { url: 'https://www.cnbc.com/oil/', label: 'CNBC' },
  ];
  const priorities = ['IMMEDIATE', 'PRIORITY', 'ROUTINE', 'PRIORITY'];
  const sources = ['CENTCOM', 'NSA', 'DIA', 'CIA', 'CYBERCOM', 'NAVCENT', 'AFCENT'];
  const categories = ['military', 'cyber', 'diplomatic', 'economic'];

  const idx = Math.floor(Math.random() * titles.length);
  const newsIdx = Math.floor(Math.random() * newsUrls.length);
  return {
    id: Date.now(),
    priority: priorities[Math.floor(Math.random() * priorities.length)],
    timestamp: new Date().toISOString(),
    title: titles[idx],
    body: bodies[idx],
    source: sources[Math.floor(Math.random() * sources.length)],
    category: categories[Math.floor(Math.random() * categories.length)],
    newsUrl: newsUrls[newsIdx].url,
    newsLabel: newsUrls[newsIdx].label,
  };
}

// Equipment Losses & Casualties — Operation Epic Fury (sourced from reports)
export const lossesData = {
  us: {
    side: 'United States',
    flag: '🇺🇸',
    casualties: [
      { icon: '💀', value: 6, label: 'KIA', sub: 'Killed in Action' },
      { icon: '🩹', value: 18, label: 'WIA', sub: 'Wounded in Action' },
      { icon: '❓', value: 0, label: 'MIA', sub: 'Missing in Action' },
      { icon: '🏥', value: 0, label: 'Non-Combat', sub: 'Injuries / Illness' },
    ],
    equipment: [
      { icon: '✈️', name: 'MQ-9 Reaper (UAV)', count: 2, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '🚙', name: 'Military Vehicles (Kuwait)', count: 3, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '🏗️', name: 'TOC Facility (Kuwait)', count: 1, status: 'damaged', bgColor: 'var(--amber-dim)' },
    ],
  },
  iran: {
    side: 'Iran',
    flag: '🇮🇷',
    casualties: [
      { icon: '💀', value: 1230, label: 'KIA', sub: 'Killed (est.) incl. 48 leaders' },
      { icon: '🩹', value: 3400, label: 'WIA', sub: 'Wounded (est.)' },
      { icon: '🏳️', value: 61, label: 'POW/MIA', sub: 'Missing at sea (87 sailors KIA)' },
      { icon: '👔', value: 48, label: 'Leaders', sub: 'Senior commanders KIA incl. Khamenei' },
    ],
    equipment: [
      { icon: '🚢', name: 'Warships (incl. Jamaran, Sahand, Sabalan)', count: 18, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '🔱', name: 'Submarine (Fateh-class)', count: 1, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '✈️', name: 'Fighter Aircraft (F-4, F-5, Su-22, Su-24)', count: 7, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '🛩️', name: 'Yak-130 (shot down)', count: 1, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '🚀', name: 'Ballistic Missile TELs & Launchers', count: 200, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '📡', name: 'Air Defense Systems (S-300, Bavar-373)', count: 200, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '🏭', name: 'Missile Production Facilities', count: 6, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '🛩️', name: 'Shahed-136 Drones (at Konarak)', count: 100, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '🏛️', name: 'Command & Leadership Buildings', count: 15, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '☢️', name: 'Nuclear Facilities (Natanz, Fordow, Arak)', count: 3, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '🏗️', name: 'Underground Missile Bunkers (B-2 strikes)', count: 12, status: 'destroyed', bgColor: 'var(--red-dim)' },
      { icon: '⚓', name: 'IRGCN Fast Attack Craft', count: 30, status: 'destroyed', bgColor: 'var(--red-dim)' },
    ],
  },
  summary: {
    totalTargetsStruck: 2000,
    operationStartDate: '2026-02-28',
    operationNames: 'Operation Epic Fury (US) / Operation Roaring Lion (Israel)',
    daysOfConflict: 6,
  },
};

// Shipping Tracker Data
export const shippingTrackerData = {
  stats: [
    { value: '2,847', label: 'Daily Transits', change: '-18%', changeColor: 'var(--red)' },
    { value: '142', label: 'Tankers in Area', change: '-31%', changeColor: 'var(--red)' },
    { value: '17.2M', label: 'Bbl/Day Flow', change: '-4.8%', changeColor: 'var(--amber)' },
    { value: '4', label: 'Active Incidents', change: '+2', changeColor: 'var(--red)' },
  ],
  // VesselFinder embed URL for Strait of Hormuz area
  embedUrl: 'https://www.vesselfinder.com/aismap?lat=26.5600&lon=56.2500&zoom=9&width=100%25&height=100%25&names=true&mmsi=0&track=0&fleet=&fleet_name=&fleet_timespan=0&fleet_hide_old_positions=&clicktoact=0&store_pos=1&ra=1',
};

// X/Twitter Feed Accounts to Track
export const xFeedAccounts = [
  { name: 'CENTCOM', handle: '@CENTCOM', desc: 'US Central Command — Official', avatar: '🏛️', url: 'https://x.com/CENTCOM' },
  { name: 'Department of Defense', handle: '@DeptofDefense', desc: 'US Department of Defense', avatar: '🇺🇸', url: 'https://x.com/DeptofDefense' },
  { name: 'OSINT Aggregator', handle: '@Liveuamap', desc: 'Live Universal Awareness Map', avatar: '🗺️', url: 'https://x.com/Liveuamap' },
  { name: 'Reuters World', handle: '@ReutersWorld', desc: 'Reuters World News', avatar: '📰', url: 'https://x.com/Reuters' },
  { name: 'Al Jazeera English', handle: '@AJEnglish', desc: 'Al Jazeera English News', avatar: '📺', url: 'https://x.com/AJEnglish' },
  { name: 'BBC Breaking News', handle: '@BBCBreaking', desc: 'BBC Breaking News', avatar: '🔴', url: 'https://x.com/BBCBreaking' },
  { name: 'AP Middle East', handle: '@AP_MiddleEast', desc: 'Associated Press Middle East', avatar: '📡', url: 'https://x.com/AP' },
  { name: 'The War Zone', handle: '@theaboronezone', desc: 'Military & Defense News', avatar: '⚔️', url: 'https://x.com/theaboronezone' },
  { name: 'Naval Institute', handle: '@NavalInstitute', desc: 'US Naval Institute News', avatar: '⚓', url: 'https://x.com/NavalInstitute' },
  { name: 'IISS', handle: '@IISS_org', desc: 'Intl Institute for Strategic Studies', avatar: '🔬', url: 'https://x.com/IISS_org' },
];

// X Search Queries for Embeds
export const xSearchQueries = [
  'Iran US military',
  'Strait of Hormuz',
  'CENTCOM Iran',
  'Persian Gulf tensions',
  'Iran sanctions',
];

