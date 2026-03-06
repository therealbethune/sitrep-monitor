// ============================================
// SITREP MONITOR — Main Application
// US-Iran Theater Command — Widget Dashboard
// ============================================

import './styles.css';
import {
  currentThreatLevel, dashboardMetrics, statusItems, tickerMessages,
  mapMarkers, majorCities, targetData, timelineEvents, intelReports, forceData,
  economicData, riskData, generateRandomIntel,
  lossesData, shippingTrackerData, xFeedAccounts, xSearchQueries,
  marketTicker
} from './data.js';

// === Clock Management ===
function updateClocks() {
  const now = new Date();
  const zuluEl = document.getElementById('zulu-time');
  const localEl = document.getElementById('local-time');
  const theaterEl = document.getElementById('theater-time');

  if (zuluEl) zuluEl.textContent = now.toISOString().slice(11, 19) + 'Z';
  if (localEl) localEl.textContent = now.toLocaleTimeString('en-US', { hour12: false });
  if (theaterEl) {
    const iranTime = new Date(now.getTime() + (3.5 * 60 * 60 * 1000) + (now.getTimezoneOffset() * 60 * 1000));
    theaterEl.textContent = iranTime.toLocaleTimeString('en-US', { hour12: false }) + ' IRST';
  }
}

// === Ticker ===
function initTicker() {
  const tickerEl = document.getElementById('ticker-content');
  if (tickerEl) tickerEl.textContent = tickerMessages.join('');
}

// === Market Ticker ===
function renderMarketTicker() {
  const container = document.getElementById('market-ticker-content');
  if (!container) return;

  const itemsHTML = marketTicker.map(t => {
    const arrow = t.direction === 'up' ? '▲' : '▼';
    return `<div class="ticker-item">
      <span class="ticker-symbol">${t.symbol}</span>
      <span class="ticker-value">${t.value}</span>
      <span class="ticker-change ${t.direction}">${arrow} ${t.changePct}</span>
    </div>`;
  }).join('');

  // Duplicate for seamless scrolling
  container.innerHTML = itemsHTML + itemsHTML;
}

// === Widget Toggle System ===
function initWidgetToggles() {
  document.querySelectorAll('.widget-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const widgetName = btn.dataset.widget;
      const widget = document.getElementById(`widget-${widgetName}`);
      if (!widget) return;

      btn.classList.toggle('active');
      const isActive = btn.classList.contains('active');
      widget.style.display = isActive ? '' : 'none';

      // Lazy-init on first show
      if (isActive) lazyInitWidget(widgetName);
    });
  });

  // Close buttons
  document.querySelectorAll('.widget-close').forEach(btn => {
    btn.addEventListener('click', () => {
      const widgetName = btn.dataset.widget;
      const widget = document.getElementById(`widget-${widgetName}`);
      const toggle = document.querySelector(`.widget-toggle[data-widget="${widgetName}"]`);
      if (widget) widget.style.display = 'none';
      if (toggle) toggle.classList.remove('active');
    });
  });
}

const renderedWidgets = new Set();

function lazyInitWidget(name) {
  if (renderedWidgets.has(name)) return;
  renderedWidgets.add(name);

  switch (name) {
    case 'map': setTimeout(() => initMap(), 100); break;
    case 'forces': renderForces(); break;
    case 'economic': renderEconomic(); break;
    case 'risk': renderRisk(); break;
    case 'losses': renderLosses(); break;
    case 'shipping': renderShipping(); break;
    case 'xfeed': renderXFeed(); break;
    case 'timeline': renderTimeline(); initTimelineFilters(); break;
    case 'targets': renderTargets(); break;
  }
}

// === Animated Counter ===
function animateCounter(element, target, duration = 1500, prefix = '', suffix = '') {
  const start = 0;
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (target - start) * eased);
    element.textContent = target >= 1000 ? prefix + current.toLocaleString() + suffix : prefix + current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// === Threat Banner ===
function renderThreatBanner() {
  const banner = document.getElementById('threat-banner');
  if (!banner) return;

  const days = lossesData.summary?.daysOfConflict || 6;
  banner.innerHTML = `
        <div class="threat-badge" style="background: var(--red-dim); border: 1px solid rgba(239,68,68,0.3); padding: 3px 10px; border-radius: 4px; font-family: var(--font-mono); font-size: 10px; font-weight: 700; color: var(--red); letter-spacing: 1px; animation: threat-flash 1s ease-in-out infinite;">
            THREATCON DELTA
        </div>
        <span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-secondary);">
            <strong style="color: var(--text-bright);">OPERATION EPIC FURY</strong> — Day ${days} — Active hostilities — ${lossesData.summary?.totalTargetsStruck?.toLocaleString() || '2,000'}+ targets struck
        </span>
        <span style="margin-left: auto; font-family: var(--font-mono); font-size: 10px; color: var(--red);">
            US: ${lossesData.us.casualties[0].value} KIA / ${lossesData.us.casualties[1].value} WIA
        </span>
        <span style="font-family: var(--font-mono); font-size: 10px; color: var(--amber);">
            Iran: ${lossesData.iran.casualties[0].value.toLocaleString()}+ KIA
        </span>
    `;
}

// === Map Section ===
let theaterMap = null;
const mapLayers = { all: [], bases: [], naval: [], missiles: [], targets: [], cities: [], zones: [] };
let shippingLayerGroup = null;

function initMap() {
  if (window._mapInitialized) return;
  window._mapInitialized = true;

  const mapEl = document.getElementById('theater-map');
  if (!mapEl || !window.L) return;

  theaterMap = L.map('theater-map', {
    center: [30, 52],
    zoom: 5,
    zoomControl: true,
    attributionControl: false,
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { maxZoom: 18 }).addTo(theaterMap);

  function createIcon(color, size = 10) {
    return L.divIcon({
      className: 'custom-marker',
      html: `<div style="width:${size}px;height:${size}px;background:${color};border-radius:50%;border:2px solid rgba(255,255,255,0.3);box-shadow:0 0 12px ${color},0 0 24px ${color}40;"></div>`,
      iconSize: [size + 4, size + 4],
      iconAnchor: [(size + 4) / 2, (size + 4) / 2],
    });
  }

  const colors = { friendly: '#3b82f6', hostile: '#ef4444', contested: '#f59e0b' };

  // Military markers
  mapMarkers.forEach(m => {
    const color = colors[m.side] || '#9ca3af';
    const size = m.type.includes('nuclear') ? 14 : m.type === 'contested' ? 16 : 10;
    const marker = L.marker([m.lat, m.lng], { icon: createIcon(color, size) })
      .bindPopup(`<div class="map-popup-title">${m.icon} ${m.name}</div><div class="map-popup-detail">${m.detail}</div><span class="map-popup-tag ${m.side}">${m.side.toUpperCase()}</span>`);
    marker.addTo(theaterMap);
    mapLayers.all.push(marker);
    if (m.type.includes('base')) mapLayers.bases.push(marker);
    if (m.type.includes('naval')) mapLayers.naval.push(marker);
    if (m.type.includes('missile') || m.type.includes('nuclear')) mapLayers.missiles.push(marker);
    if (m.type === 'contested') mapLayers.zones.push(marker);
  });

  // Target markers — red pulsing with strike count
  targetData.forEach(t => {
    const marker = L.marker([t.lat, t.lng], {
      icon: L.divIcon({
        className: 'custom-marker',
        html: `<div style="position:relative;width:16px;height:16px;"><div style="width:16px;height:16px;background:rgba(239,68,68,0.3);border:2px solid rgba(239,68,68,0.6);border-radius:50%;animation:dot-pulse 2s ease-in-out infinite;"></div><div style="position:absolute;top:-8px;right:-8px;background:#ef4444;font-size:8px;font-weight:700;color:#fff;border-radius:50%;width:14px;height:14px;display:flex;align-items:center;justify-content:center;font-family:monospace;">${t.strikes}</div></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      })
    }).bindPopup(`<div class="map-popup-title">🎯 ${t.name}</div><div class="map-popup-detail">${t.detail}</div><div style="margin-top:4px;font-weight:700;color:#ef4444;">${t.strikes} strike sorties</div><span class="map-popup-tag hostile">${t.status.toUpperCase()}</span>`);
    marker.addTo(theaterMap);
    mapLayers.all.push(marker);
    mapLayers.targets.push(marker);
  });

  // City labels
  majorCities.forEach(c => {
    const size = c.isCapital ? 'font-size:11px;font-weight:700;' : 'font-size:9px;font-weight:500;';
    const marker = L.marker([c.lat, c.lng], {
      icon: L.divIcon({
        className: 'city-label',
        html: `<div style="white-space:nowrap;${size}color:rgba(255,255,255,0.7);text-shadow:0 0 6px rgba(0,0,0,0.8),0 0 3px #000;font-family:'Inter',sans-serif;pointer-events:none;">${c.isCapital ? '★ ' : ''}${c.name}</div>`,
        iconSize: [100, 16],
        iconAnchor: [0, 8],
      })
    });
    marker.addTo(theaterMap);
    mapLayers.all.push(marker);
    mapLayers.cities.push(marker);
  });

  // Strait of Hormuz zone
  L.circle([26.56, 56.25], {
    radius: 80000, color: '#f59e0b', fillColor: '#f59e0b', fillOpacity: 0.08, weight: 1, dashArray: '5, 10',
  }).addTo(theaterMap);

  // Iran outline
  L.polygon([
    [39.78, 44.05], [39.4, 48.5], [38.5, 53.5], [37.5, 57.5],
    [35.1, 61.2], [31, 61.8], [25.3, 61.5], [25.2, 57.1],
    [27.1, 56.0], [26.7, 54.0], [27.8, 51.4], [29.9, 50.3],
    [30.0, 48.0], [31.3, 47.5], [32.9, 46.0], [35.2, 45.4],
    [36.6, 44.8], [38.3, 44.1],
  ], { color: 'rgba(239, 68, 68, 0.3)', fillColor: 'rgba(239, 68, 68, 0.05)', weight: 1 }).addTo(theaterMap);

  // Shipping layer (VesselFinder iframe overlay — toggled)
  shippingLayerGroup = L.layerGroup();

  // Layer toggle controls
  document.querySelectorAll('#widget-map .control-btn[data-layer]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#widget-map .control-btn[data-layer]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const layer = btn.dataset.layer;

      // Remove all markers first
      Object.values(mapLayers).flat().forEach(m => theaterMap.removeLayer(m));
      theaterMap.removeLayer(shippingLayerGroup);

      if (layer === 'all') {
        mapLayers.all.forEach(m => m.addTo(theaterMap));
      } else if (layer === 'shipping') {
        // Show shipping iframe overlay
        theaterMap.setView([26.56, 56.25], 9);
        const embedUrl = shippingTrackerData.embedUrl;
        L.popup({ maxWidth: 900, maxHeight: 600, className: 'shipping-popup' })
          .setLatLng([26.56, 56.25])
          .setContent(`<iframe src="${embedUrl}" style="width:800px;height:500px;border:none;border-radius:4px;" loading="lazy"></iframe>`)
          .openOn(theaterMap);
      } else if (layer === 'flights') {
        // Show FlightRadar24 overlay centered on Iran/Gulf — using embeddable widget
        mapLayers.all.forEach(m => m.addTo(theaterMap));
        theaterMap.setView([29, 54], 6);
        L.popup({ maxWidth: 820, maxHeight: 620, className: 'shipping-popup', closeButton: true })
          .setLatLng([29, 54])
          .setContent(`<div style="text-align:center;">
            <div style="font-family:var(--font-mono);font-size:10px;color:#9ca3af;margin-bottom:4px;">✈️ LIVE FLIGHT TRACKER — Iran / Persian Gulf Region</div>
            <iframe src="https://www.flightradar24.com/29.00,54.00/6" style="width:800px;height:550px;border:1px solid rgba(255,255,255,0.1);border-radius:4px;background:#0a0a0a;" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin"></iframe>
            <div style="font-family:var(--font-mono);font-size:8px;color:#6b7280;margin-top:4px;">Data: FlightRadar24 | <a href="https://www.flightradar24.com/29.00,54.00/6" target="_blank" style="color:#00f0ff;">Open Full Screen ↗</a></div>
          </div>`)
          .openOn(theaterMap);
      } else if (mapLayers[layer]) {
        mapLayers[layer].forEach(m => m.addTo(theaterMap));
      }
    });
  });

  // Legend
  const legendEl = document.getElementById('map-legend');
  if (legendEl) {
    legendEl.innerHTML = `
            <div class="legend-item"><div class="legend-dot" style="background:#3b82f6;box-shadow:0 0 6px #3b82f6;"></div> US/Allied</div>
            <div class="legend-item"><div class="legend-dot" style="background:#ef4444;box-shadow:0 0 6px #ef4444;"></div> Iranian</div>
            <div class="legend-item"><div class="legend-dot" style="background:#f59e0b;box-shadow:0 0 6px #f59e0b;"></div> Contested</div>
            <div class="legend-item"><div class="legend-dot" style="background:#8b5cf6;box-shadow:0 0 6px #8b5cf6;"></div> Nuclear</div>
            <div class="legend-item"><div class="legend-dot" style="background:#ef4444;box-shadow:0 0 6px #ef4444;border:2px solid rgba(239,68,68,0.6);"></div> Target (×strikes)</div>
            <div class="legend-item" style="color:rgba(255,255,255,0.5);">★ Capital / City Labels</div>
        `;
  }

  setTimeout(() => theaterMap.invalidateSize(), 200);
}

// === Targets Section ===
function renderTargets() {
  const container = document.getElementById('targets-container');
  if (!container) return;

  // Sort by strike count descending
  const sorted = [...targetData].sort((a, b) => b.strikes - a.strikes);
  const totalStrikes = sorted.reduce((sum, t) => sum + t.strikes, 0);

  container.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;padding:0 8px;">
            <span style="font-family:var(--font-mono);font-size:10px;color:var(--text-muted);">${sorted.length} CONFIRMED TARGETS</span>
            <span style="font-family:var(--font-mono);font-size:10px;color:var(--red);">${totalStrikes} TOTAL SORTIES</span>
        </div>
        ${sorted.map(t => `
            <div class="target-item">
                <div class="target-strikes">${t.strikes}</div>
                <div class="target-info">
                    <div class="target-name">${t.name}</div>
                    <div class="target-detail">${t.city} — ${t.detail}</div>
                </div>
                <span class="target-type-tag ${t.type}">${t.type}</span>
                <span class="target-status ${t.status}">${t.status.toUpperCase()}</span>
            </div>
        `).join('')}
    `;
}

// === Timeline Section ===
function renderTimeline(filter = 'all') {
  const container = document.getElementById('timeline-container');
  if (!container) return;
  const filtered = filter === 'all' ? timelineEvents : timelineEvents.filter(e => e.category === filter);
  container.innerHTML = filtered.map(e => {
    const time = new Date(e.time);
    const timeStr = time.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' ' +
      time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    return `
            <div class="timeline-event">
                <div class="timeline-marker"><div class="timeline-dot ${e.category}"></div><div class="timeline-line"></div></div>
                <div class="timeline-content">
                    <div class="timeline-time">${timeStr}Z</div>
                    <div class="timeline-title">${e.title}</div>
                    <div class="timeline-desc">${e.desc}</div>
                    <span class="timeline-tag tag-${e.category}">${e.category}</span>
                </div>
            </div>`;
  }).join('');
}

function initTimelineFilters() {
  document.querySelectorAll('#widget-timeline .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#widget-timeline .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTimeline(btn.dataset.filter);
    });
  });
}

// === Intel Feed ===
let currentIntel = [...intelReports];

function renderIntelFeed(filter = 'all') {
  const container = document.getElementById('intel-feed');
  if (!container) return;
  const filtered = filter === 'all' ? currentIntel : currentIntel.filter(r => r.priority === filter);

  container.innerHTML = filtered.map(r => {
    const time = new Date(r.timestamp);
    const timeStr = time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    const newsLinkHtml = r.newsUrl ? `<a href="${r.newsUrl}" target="_blank" rel="noopener noreferrer" class="intel-news-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>${r.newsLabel || 'Read More'}</a>` : '';
    return `
            <div class="intel-card">
                <div class="intel-card-header">
                    <span class="intel-priority ${r.priority}">${r.priority}</span>
                    <span class="intel-timestamp">${timeStr}Z</span>
                </div>
                <div class="intel-title">${r.title}</div>
                <div class="intel-body">${r.body}</div>
                <div class="intel-footer">
                    <span class="intel-source">SRC: ${r.source}</span>
                    <span class="intel-category tag-${r.category}" style="font-family:var(--font-mono);font-size:9px;font-weight:600;padding:2px 8px;border-radius:4px;letter-spacing:0.5px;text-transform:uppercase;">${r.category}</span>
                </div>
                ${newsLinkHtml}
            </div>`;
  }).join('');
}

function initIntelFilters() {
  document.querySelectorAll('#widget-intel .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#widget-intel .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderIntelFeed(btn.dataset.filter);
    });
  });
}

function startIntelUpdates() {
  setInterval(() => {
    const newReport = generateRandomIntel();
    currentIntel.unshift(newReport);
    if (currentIntel.length > 20) currentIntel.pop();
    const widget = document.getElementById('widget-intel');
    if (widget && widget.style.display !== 'none') {
      const activeFilter = document.querySelector('#widget-intel .filter-btn.active');
      renderIntelFeed(activeFilter ? activeFilter.dataset.filter : 'all');
    }
  }, 30000);
}

// === Forces Section ===
function renderForces() {
  const container = document.getElementById('forces-container');
  if (!container) return;
  function renderForcePanel(data, side) {
    return `<div class="force-panel"><div class="force-panel-header"><span class="force-country">${data.country}</span><span class="force-flag">${data.flag}</span></div><div class="force-categories">${data.categories.map(cat => {
      const pct = (cat.value / cat.maxCount) * 100;
      return `<div class="force-category"><div class="force-icon" style="background:${cat.bgColor};">${cat.icon}</div><div class="force-details"><div class="force-cat-name">${cat.name}</div><div class="force-bar"><div class="force-bar-fill ${side}" style="width:0%;" data-target="${Math.min(pct, 100)}"></div></div><div class="force-count">${cat.count}</div></div></div>`;
    }).join('')}</div></div>`;
  }
  container.innerHTML = `${renderForcePanel(forceData.us, 'us')}${renderForcePanel(forceData.iran, 'iran')}<div class="forces-comparison"><div class="comparison-title">Force Comparison Matrix</div><div class="comparison-grid">${forceData.comparison.map(c => `<div class="comparison-item"><div class="comparison-label">${c.label}</div><div class="comparison-values"><span class="comp-us">${c.us}</span><span class="comp-vs">vs</span><span class="comp-iran">${c.iran}</span></div></div>`).join('')}</div></div>`;
  setTimeout(() => {
    container.querySelectorAll('.force-bar-fill[data-target]').forEach((bar, i) => {
      setTimeout(() => { bar.style.width = bar.dataset.target + '%'; }, 100 + i * 80);
    });
  }, 200);
}

// === Economic Section ===
function renderEconomic() {
  const container = document.getElementById('economic-container');
  if (!container) return;
  const econ = economicData;
  container.innerHTML = `
        <div class="econ-card wide"><div class="econ-card-title">Brent Crude Oil ($/bbl)</div><div style="display:flex;align-items:baseline;gap:16px;"><div class="econ-big-value">$${econ.oilPrice.current.toFixed(2)}</div><div class="econ-change ${econ.oilPrice.direction}">${econ.oilPrice.change}</div></div><div class="econ-chart-container"><canvas id="oil-chart"></canvas></div></div>
        <div class="econ-card"><div class="econ-card-title">Sanctions Enforcement</div><div class="sanction-list">${econ.sanctions.map(s => `<div class="sanction-item"><div class="sanction-header"><span class="sanction-name">${s.name}</span><span class="sanction-pct">${s.pct}%</span></div><div class="sanction-bar"><div class="sanction-bar-fill" style="width:0%;" data-target="${s.pct}"></div></div></div>`).join('')}</div></div>
        <div class="econ-card wide"><div class="econ-card-title">Critical Shipping Routes</div><div class="shipping-routes">${econ.shippingRoutes.map(r => `<div class="route-item"><div class="route-status-dot" style="background:var(--${r.status});box-shadow:0 0 8px var(--${r.status});"></div><span class="route-name">${r.name}</span><span class="route-detail" style="color:var(--${r.status});">${r.statusText}</span><span class="route-detail">${r.detail}</span></div>`).join('')}</div></div>
    `;
  setTimeout(() => {
    container.querySelectorAll('.sanction-bar-fill[data-target]').forEach((bar, i) => {
      setTimeout(() => { bar.style.width = bar.dataset.target + '%'; }, 200 + i * 100);
    });
  }, 200);
  setTimeout(() => drawOilChart(), 300);
}

function drawOilChart() {
  const canvas = document.getElementById('oil-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = rect.height + 'px';
  ctx.scale(dpr, dpr);
  const data = economicData.oilPrice.history;
  const w = rect.width, h = rect.height, padding = 30;
  const minVal = Math.min(...data) - 5, maxVal = Math.max(...data) + 5;
  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    const y = padding + (i / 4) * (h - padding * 2);
    ctx.beginPath(); ctx.moveTo(padding, y); ctx.lineTo(w - padding, y); ctx.stroke();
    const val = maxVal - (i / 4) * (maxVal - minVal);
    ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.font = '10px JetBrains Mono'; ctx.fillText('$' + val.toFixed(0), 0, y + 4);
  }
  const gradient = ctx.createLinearGradient(0, padding, 0, h - padding);
  gradient.addColorStop(0, 'rgba(0,240,255,0.15)'); gradient.addColorStop(1, 'rgba(0,240,255,0.0)');
  ctx.beginPath();
  data.forEach((val, i) => { const x = padding + (i / (data.length - 1)) * (w - padding * 2); const y = padding + ((maxVal - val) / (maxVal - minVal)) * (h - padding * 2); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
  ctx.lineTo(padding + (w - padding * 2), h - padding); ctx.lineTo(padding, h - padding); ctx.closePath(); ctx.fillStyle = gradient; ctx.fill();
  ctx.beginPath();
  data.forEach((val, i) => { const x = padding + (i / (data.length - 1)) * (w - padding * 2); const y = padding + ((maxVal - val) / (maxVal - minVal)) * (h - padding * 2); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
  ctx.strokeStyle = '#00f0ff'; ctx.lineWidth = 2; ctx.shadowColor = '#00f0ff'; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
}

// === Risk Section ===
function renderRisk() {
  const container = document.getElementById('risk-container');
  if (!container) return;
  const { matrix, scenarios } = riskData;
  const likelihoodLabels = ['Rare', 'Unlikely', 'Possible', 'Likely', 'Almost Certain'];
  function getSeverity(row, col) { const score = row * col; if (score >= 16) return 'critical'; if (score >= 9) return 'high'; if (score >= 4) return 'medium'; return 'low'; }
  let matrixHTML = '<div class="risk-label y-axis" style="grid-row:1/6;grid-column:1;">← IMPACT →</div>';
  for (let row = 5; row >= 1; row--) { for (let col = 1; col <= 5; col++) { const gridRow = 6 - row; const item = matrix.find(m => m.row === row && m.col === col); const severity = getSeverity(row, col); matrixHTML += `<div class="risk-cell severity-${severity} ${item ? 'has-item' : ''}" style="grid-row:${gridRow};grid-column:${col + 1};" ${item ? `title="${item.label}: ${item.category}"` : ''}>${item ? item.label : ''}</div>`; } }
  likelihoodLabels.forEach((label, i) => { matrixHTML += `<div class="risk-label" style="grid-row:6;grid-column:${i + 2};font-size:8px;">${label}</div>`; });
  container.innerHTML = `<div class="risk-matrix-wrapper"><div class="risk-matrix-title">Threat Assessment Matrix</div><div class="risk-matrix">${matrixHTML}</div></div><div class="risk-scenarios"><div style="font-size:14px;font-weight:600;color:var(--text-bright);margin-bottom:8px;">Scenario Analysis</div>${scenarios.map(s => `<div class="scenario-card"><div class="scenario-header"><span class="scenario-title">${s.title}</span><span class="scenario-prob ${s.probability}">${s.probPct}</span></div><div class="scenario-desc">${s.desc}</div><div class="scenario-impact">${s.impact}</div></div>`).join('')}</div>`;
}

// === Equipment Losses & Casualties ===
function renderLosses() {
  const container = document.getElementById('losses-container');
  if (!container) return;
  function renderCasualtyCards(casualties) {
    return casualties.map(c => `<div class="casualty-card"><div class="casualty-icon">${c.icon}</div><div class="casualty-value" data-count="${c.value}">0</div><div class="casualty-label">${c.label}</div><div class="casualty-sub">${c.sub}</div></div>`).join('');
  }
  function renderEquipmentList(equipment) {
    return equipment.map(e => `<div class="equipment-item"><div class="equip-icon" style="background:${e.bgColor};">${e.icon}</div><span class="equip-name">${e.name}</span><span class="equip-count" style="color:${e.status === 'destroyed' ? 'var(--red)' : 'var(--amber)'};">${e.count}</span><span class="equip-status ${e.status}">${e.status.toUpperCase()}</span></div>`).join('');
  }
  container.innerHTML = `
        <div class="losses-panel"><div class="losses-panel-header"><span class="losses-panel-title">${lossesData.us.side}</span><span style="font-size:20px;">${lossesData.us.flag}</span></div><div class="casualty-grid">${renderCasualtyCards(lossesData.us.casualties)}</div><div style="font-size:10px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:1px;margin:8px 0 6px;">Equipment</div><div class="equipment-list">${renderEquipmentList(lossesData.us.equipment)}</div></div>
        <div class="losses-panel"><div class="losses-panel-header"><span class="losses-panel-title">${lossesData.iran.side}</span><span style="font-size:20px;">${lossesData.iran.flag}</span></div><div class="casualty-grid">${renderCasualtyCards(lossesData.iran.casualties)}</div><div style="font-size:10px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:1px;margin:8px 0 6px;">Equipment</div><div class="equipment-list">${renderEquipmentList(lossesData.iran.equipment)}</div></div>
    `;
  setTimeout(() => { container.querySelectorAll('[data-count]').forEach(el => { animateCounter(el, parseInt(el.dataset.count)); }); }, 200);
}

// === Shipping Tracker ===
function renderShipping() {
  const container = document.getElementById('shipping-container');
  if (!container) return;
  const { stats, embedUrl } = shippingTrackerData;
  container.innerHTML = `
        <div class="shipping-info-bar">${stats.map(s => `<div class="shipping-stat"><div class="shipping-stat-value">${s.value}</div><div class="shipping-stat-label">${s.label}</div><div class="shipping-stat-change" style="color:${s.changeColor};">${s.change}</div></div>`).join('')}</div>
        <div class="shipping-embed-wrapper"><iframe src="${embedUrl}" title="Strait of Hormuz Shipping" loading="lazy" referrerpolicy="no-referrer" allow="geolocation"></iframe></div>
    `;
}

// === X Feed Section ===
function renderXFeed() {
  const container = document.getElementById('xfeed-container');
  if (!container) return;
  container.innerHTML = `
        <div class="x-accounts-grid" style="padding:10px;">
            ${xFeedAccounts.map(a => `<a class="x-account-card" href="${a.url}" target="_blank" rel="noopener noreferrer"><div class="x-avatar">${a.avatar}</div><div class="x-account-info"><div class="x-account-name">${a.name}</div><div class="x-account-handle">${a.handle}</div><div class="x-account-desc">${a.desc}</div></div><span class="x-follow-btn">VIEW</span></a>`).join('')}
        </div>
    `;
}

// === Initialize Application ===
function init() {
  updateClocks();
  setInterval(updateClocks, 1000);
  initTicker();
  initWidgetToggles();

  // Render always-visible widgets
  renderMarketTicker();
  renderThreatBanner();
  renderIntelFeed();
  initIntelFilters();
  renderLosses();
  renderTargets();

  // Init map (it's default-on)
  setTimeout(() => {
    lazyInitWidget('map');
  }, 200);

  // Start live updates
  startIntelUpdates();

  // Handle window resize
  window.addEventListener('resize', () => {
    if (theaterMap) theaterMap.invalidateSize();
    const econ = document.getElementById('widget-economic');
    if (econ && econ.style.display !== 'none') drawOilChart();
  });
}

document.addEventListener('DOMContentLoaded', init);
