// Perple — Popup Controller
// - Quick Main-Panel Hex Color Selector + On-Page Pixel Loupe Eyedropper
// - 100% In-Popup Custom 4-Color Studio (Base, Surface, Text, Accent) with Slot Eyedropper
// - Royal Purple #1, Monochrome #2, JetBrains Mono default + "+" Add Your Own Font

const BUILTIN_FONTS = [
  { key: 'jetbrains',    label: 'JetBrains Mono',   previewStyle: "font-family: 'JetBrains Mono', monospace; font-size: 12.5px;" },
  { key: 'default',      label: 'Site Default',     previewStyle: "font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; font-weight: 500;" },
  { key: 'inter',        label: 'Inter',            previewStyle: "font-family: 'Inter', sans-serif; font-weight: 600;" },
  { key: 'lexend',       label: 'Lexend Deca',      previewStyle: "font-family: 'Lexend Deca', sans-serif; font-weight: 500;" },
  { key: 'merriweather', label: 'Merriweather',     previewStyle: "font-family: 'Merriweather', serif; font-weight: 400;" },
  { key: 'playfair',     label: 'Playfair Display', previewStyle: "font-family: 'Playfair Display', serif; font-weight: 600;" },
  { key: 'caveat',       label: 'Caveat',           previewStyle: "font-family: 'Caveat', cursive; font-size: 17px;" }
];

const MINIMAL_PRESETS = [
  {
    key: 'royalPurple',
    name: 'Royal Purple',
    hue: 258, sat: 82,
    dark:  { bg: '#120f1e', surface: '#1c182e', text: '#f4f2ff', accent: '#a78bfa', orb: ['#c4b5fd', '#5b21b6', '#8b5cf6'] },
    light: { bg: '#fbfaff', surface: '#f2effb', text: '#1a162b', accent: '#7c3aed', orb: ['#ddd6fe', '#6d28d9', '#a78bfa'] }
  },
  {
    key: 'monochrome',
    name: 'Monochrome',
    hue: 0, sat: 0,
    dark:  { bg: '#0c0c0e', surface: '#18181b', text: '#f4f4f5', accent: '#e4e4e7', orb: ['#e4e4e7', '#18181b', '#71717a'] },
    light: { bg: '#ffffff', surface: '#f4f4f5', text: '#111113', accent: '#27272a', orb: ['#f4f4f5', '#27272a', '#a1a1aa'] }
  },
  {
    key: 'matchaMint',
    name: 'Matcha Mint',
    hue: 158, sat: 66,
    dark:  { bg: '#0e1612', surface: '#16221c', text: '#eef8f2', accent: '#34d399', orb: ['#a7f3d0', '#047857', '#34d399'] },
    light: { bg: '#f9fdfb', surface: '#edf7f1', text: '#11241a', accent: '#059669', orb: ['#bbf7d0', '#15803d', '#86efac'] }
  },
  {
    key: 'nordicIce',
    name: 'Nordic Ice',
    hue: 199, sat: 80,
    dark:  { bg: '#0d141d', surface: '#15202e', text: '#eef6ff', accent: '#38bdf8', orb: ['#bae6fd', '#0369a1', '#38bdf8'] },
    light: { bg: '#f9fcff', surface: '#edf4fa', text: '#102030', accent: '#0284c7', orb: ['#e0f2fe', '#0369a1', '#7dd3fc'] }
  },
  {
    key: 'solarAmber',
    name: 'Solar Amber',
    hue: 40, sat: 88,
    dark:  { bg: '#14110d', surface: '#1f1b15', text: '#fcf7ef', accent: '#fbbf24', orb: ['#fde68a', '#b45309', '#f59e0b'] },
    light: { bg: '#fffdf8', surface: '#f8f2e4', text: '#241c10', accent: '#d97706', orb: ['#fef08a', '#a16207', '#facc15'] }
  },
  {
    key: 'coralPeach',
    name: 'Coral Peach',
    hue: 22, sat: 86,
    dark:  { bg: '#16100e', surface: '#221916', text: '#fdf4f0', accent: '#fb923c', orb: ['#fed7aa', '#c2410c', '#fb923c'] },
    light: { bg: '#fffbf9', surface: '#faefe9', text: '#261712', accent: '#ea580c', orb: ['#ffedd5', '#c2410c', '#fdba74'] }
  },
  {
    key: 'rosePink',
    name: 'Rosé Pink',
    hue: 348, sat: 82,
    dark:  { bg: '#171018', surface: '#231826', text: '#fcf2f8', accent: '#fb7185', orb: ['#fecdd3', '#be123c', '#fb7185'] },
    light: { bg: '#fffafd', surface: '#faedf3', text: '#26131d', accent: '#e11d48', orb: ['#fce7f3', '#be185d', '#f472b6'] }
  }
];

const QUICK_SWATCHES = ['#0c0c0e', '#1c182e', '#ffffff', '#a78bfa', '#ff4264', '#38bdf8', '#34d399', '#fbbf24'];

const SHUFFLE_IDEAS = [
  { bg: '#0c0c0e', surface: '#18181b', text: '#f4f4f5', accent: '#e4e4e7' },
  { bg: '#0f111a', surface: '#1a1d2e', text: '#eef1ff', accent: '#c084fc' },
  { bg: '#111114', surface: '#1c1c22', text: '#f5f5f7', accent: '#ff4264' },
  { bg: '#0c1517', surface: '#142327', text: '#e9fbfc', accent: '#2dd4bf' },
  { bg: '#ffffff', surface: '#f4f4f5', text: '#111113', accent: '#18181b' },
  { bg: '#fcfbff', surface: '#f1edfa', text: '#1a1529', accent: '#7c3aed' },
  { bg: '#f8fcfa', surface: '#eaf5ef', text: '#112219', accent: '#059669' }
];

const DEFAULT_THEME = {
  enabled: false,
  preset: 'royalPurple',
  customColors: null,
  hue: 258,
  sat: 82,
  mode: 'dark',
  font: 'jetbrains',
  fontScale: 100
};

const SUN_SVG = `<svg width="15" height="15" viewBox="0 0 16 16" fill="none">
  <circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="1.4"/>
  <path d="M8 1.5V3M8 13V14.5M1.5 8H3M13 8H14.5M3.4 3.4L4.45 4.45M11.55 11.55L12.6 12.6M12.6 3.4L11.55 4.45M4.45 11.55L3.4 12.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
</svg>`;

const MOON_SVG = `<svg width="14" height="14" viewBox="0 0 16 16" fill="none">
  <path d="M13.2 10.1A5.5 5.5 0 0 1 5.9 2.8a5.5 5.5 0 1 0 7.3 7.3Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`;

const PALETTE_PLUS_SVG = `<svg width="15" height="15" viewBox="0 0 16 16" fill="none">
  <path d="M8 3.2V12.8M3.2 8H12.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
</svg>`;

// State
let activeTabId = null;
let activeWindowId = null;
let currentHost = null;
let currentScope = 'site';
let theme = { ...DEFAULT_THEME };
let customFonts = [];
let customPalettes = [];
let isDraggingWheel = false;
let isDraggingSV = false;
let isDraggingHue = false;
let openDrawer = null; // null | 'font' | 'color'
let shuffleIndex = 0;
let renderedOrbSignature = '';
const popupLoadedFonts = new Set();

// Inline Color Studio State
let activeSlot = 'bg';
let studioColors = { bg: '#120f1e', surface: '#1c182e', text: '#f4f2ff', accent: '#a78bfa' };
let pickerHsv = { h: 258, s: 0.5, v: 0.12 };

// DOM Refs
const appPanel = document.getElementById('appPanel');
const enableToggle = document.getElementById('enableToggle');
const activeDot = document.getElementById('activeDot');
const closeBtn = document.getElementById('closeBtn');
const unsupportedBanner = document.getElementById('unsupportedBanner');
const mainControls = document.getElementById('mainControls');
const footerBar = document.getElementById('footerBar');

const wheelWrapper = document.getElementById('wheelWrapper');
const canvas = document.getElementById('colorWheel');
const ctx = canvas.getContext('2d');
const wheelKnob = document.getElementById('wheelKnob');
const mainSwatchBtn = document.getElementById('mainSwatchBtn');
const siteSwatch = document.getElementById('siteSwatch');
const mainHexInput = document.getElementById('mainHexInput');
const mainEyedropperBtn = document.getElementById('mainEyedropperBtn');
const siteLabel = document.getElementById('siteLabel');

const modeBtn = document.getElementById('modeBtn');
const modeIcon = document.getElementById('modeIcon');
const modeText = document.getElementById('modeText');

const fontDecBtn = document.getElementById('fontDecBtn');
const fontIncBtn = document.getElementById('fontIncBtn');
const fontResetBtn = document.getElementById('fontResetBtn');
const scaleBadge = document.getElementById('scaleBadge');

const fontGrid = document.getElementById('fontGrid');
const orbsRow = document.getElementById('orbsRow');
const fontTooltip = document.getElementById('fontTooltip');

// Add Font Drawer Refs
const addFontDrawer = document.getElementById('addFontDrawer');
const closeFontDrawerBtn = document.getElementById('closeFontDrawerBtn');
const addFontForm = document.getElementById('addFontForm');
const fontNameInput = document.getElementById('fontNameInput');
const addFontSubmitBtn = document.getElementById('addFontSubmitBtn');
const openFontImporterBtn = document.getElementById('openFontImporterBtn');
const addFontStatus = document.getElementById('addFontStatus');

// In-Popup Custom Color Studio Refs
const colorStudioDrawer = document.getElementById('colorStudioDrawer');
const closeColorDrawerBtn = document.getElementById('closeColorDrawerBtn');
const shuffleColorsBtn = document.getElementById('shuffleColorsBtn');
const colorSlotTabs = document.getElementById('colorSlotTabs');
const slotChipBg = document.getElementById('slotChipBg');
const slotChipSurface = document.getElementById('slotChipSurface');
const slotChipText = document.getElementById('slotChipText');
const slotChipAccent = document.getElementById('slotChipAccent');
const svBox = document.getElementById('svBox');
const svCanvas = document.getElementById('svCanvas');
const svCtx = svCanvas.getContext('2d');
const svCursor = document.getElementById('svCursor');
const hueBar = document.getElementById('hueBar');
const hueThumb = document.getElementById('hueThumb');
const hexPreview = document.getElementById('hexPreview');
const hexInput = document.getElementById('hexInput');
const studioEyedropperBtn = document.getElementById('studioEyedropperBtn');
const quickSwatches = document.getElementById('quickSwatches');
const savePaletteForm = document.getElementById('savePaletteForm');
const paletteNameInput = document.getElementById('paletteNameInput');

const scopeSiteBtn = document.getElementById('scopeSiteBtn');
const scopeAllBtn = document.getElementById('scopeAllBtn');
const resetBtn = document.getElementById('resetBtn');

// -------------------------------------------------------
// Color Math Utilities
// -------------------------------------------------------
function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function sanitizeFontName(name) {
  return String(name || '').replace(/['"\\;{}<>]/g, '').trim();
}

function base64ToUint8Array(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function normalizeHex(raw) {
  if (!raw) return null;
  let clean = String(raw).trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return `#${clean.toLowerCase()}`;
  }
  return null;
}

function hexToHsl(hex) {
  const norm = normalizeHex(hex) || '#a78bfa';
  const r = parseInt(norm.slice(1, 3), 16) / 255;
  const g = parseInt(norm.slice(3, 5), 16) / 255;
  const b = parseInt(norm.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return { h: Math.round(h) % 360, s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hsvToHex(h, s, v) {
  const hh = ((h % 360) + 360) % 360;
  const c = v * s;
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
  const m = v - c;
  let r = 0, g = 0, b = 0;
  if (hh < 60) { r = c; g = x; b = 0; }
  else if (hh < 120) { r = x; g = c; b = 0; }
  else if (hh < 180) { r = 0; g = c; b = x; }
  else if (hh < 240) { r = 0; g = x; b = c; }
  else if (hh < 300) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }
  const toHex = (n) => Math.round((n + m) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexToHsv(hex, fallbackHue = 258) {
  const norm = normalizeHex(hex);
  if (!norm) return { h: fallbackHue, s: 0.5, v: 0.5 };
  const r = parseInt(norm.slice(1, 3), 16) / 255;
  const g = parseInt(norm.slice(3, 5), 16) / 255;
  const b = parseInt(norm.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = fallbackHue;
  if (d > 0.0001) {
    if (max === r) h = 60 * (((g - b) / d) % 6);
    else if (max === g) h = 60 * ((b - r) / d + 2);
    else h = 60 * ((r - g) / d + 4);
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : d / max;
  const v = max;
  return { h, s, v };
}

function hslToHex(h, s, l) {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; b = 0; }
  else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; }
  else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }
  const toHex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexLightness(hex) {
  return hexToHsl(hex).l;
}

function getCurrentFourHex() {
  if (theme.customColors) return { ...theme.customColors };
  if (theme.preset) {
    const customP = customPalettes.find((p) => p.id === theme.preset);
    if (customP) return { bg: customP.bg, surface: customP.surface, text: customP.text, accent: customP.accent };
    const builtinP = MINIMAL_PRESETS.find((p) => p.key === theme.preset);
    if (builtinP) {
      const m = builtinP[theme.mode === 'light' ? 'light' : 'dark'];
      return { bg: m.bg, surface: m.surface, text: m.text, accent: m.accent };
    }
  }
  const h = theme.hue;
  const s = theme.sat;
  if (theme.mode === 'light') {
    return {
      bg: hslToHex(h, Math.min(26, Math.round(s * 0.28)), 98),
      surface: hslToHex(h, Math.min(32, Math.round(s * 0.34)), 94),
      text: hslToHex(h, Math.min(24, Math.round(s * 0.24)), 12),
      accent: hslToHex(h, s < 8 ? 14 : Math.max(62, Math.min(88, s)), 44)
    };
  }
  return {
    bg: hslToHex(h, Math.min(46, Math.round(s * 0.44)), 9),
    surface: hslToHex(h, Math.min(42, Math.round(s * 0.40)), 14),
    text: hslToHex(h, Math.min(22, Math.round(s * 0.20)), 94),
    accent: hslToHex(h, s < 8 ? 12 : Math.max(58, Math.min(92, s)), 70)
  };
}

function setStatus(msg, type = '') {
  addFontStatus.textContent = msg;
  addFontStatus.className = `drawer-status ${type}`.trim();
}

async function loadCustomFontInPopup(fontObj) {
  if (!fontObj || !fontObj.id || popupLoadedFonts.has(fontObj.id)) return;
  try {
    if (fontObj.source === 'upload' && fontObj.dataBase64) {
      const ff = new FontFace(fontObj.name, base64ToUint8Array(fontObj.dataBase64));
      await ff.load();
      document.fonts.add(ff);
      popupLoadedFonts.add(fontObj.id);
    } else if (fontObj.source === 'google') {
      const resp = await chrome.runtime.sendMessage({
        type: 'RMX_FETCH_FONT',
        family: fontObj.name,
        googleQuery: fontObj.google || null
      });
      if (resp && resp.ok && Array.isArray(resp.faces) && resp.faces.length > 0) {
        for (const f of resp.faces) {
          const ff = new FontFace(f.family, base64ToUint8Array(f.base64), {
            weight: f.weight || '400',
            style: f.style || 'normal'
          });
          await ff.load();
          document.fonts.add(ff);
        }
        popupLoadedFonts.add(fontObj.id);
      }
    }
  } catch {
    // Ignore preview error
  }
}

// -------------------------------------------------------
// Main Color Wheel Rendering
// -------------------------------------------------------
const WHEEL_SIZE = 166;
const CENTER = WHEEL_SIZE / 2;
const OUTER_RADIUS = 79;
const RING_THICKNESS = 9;
const INNER_RADIUS = OUTER_RADIUS - RING_THICKNESS;
const KNOB_TRACK_MAX = INNER_RADIUS - 15;

function setupCanvasHiDPI() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = WHEEL_SIZE * dpr;
  canvas.height = WHEEL_SIZE * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawWheel() {
  ctx.clearRect(0, 0, WHEEL_SIZE, WHEEL_SIZE);

  ctx.save();
  ctx.beginPath();
  ctx.arc(CENTER, CENTER, INNER_RADIUS + 1, 0, Math.PI * 2);
  ctx.closePath();

  const innerGrad = ctx.createRadialGradient(CENTER, CENTER, 4, CENTER, CENTER, INNER_RADIUS);
  if (theme.mode === 'light') {
    innerGrad.addColorStop(0, '#ffffff');
    innerGrad.addColorStop(0.68, `hsl(${theme.hue}, ${Math.min(28, Math.round(theme.sat * 0.35))}%, 97%)`);
    innerGrad.addColorStop(1, `hsl(${theme.hue}, ${Math.max(theme.sat, 45)}%, 84%)`);
  } else {
    innerGrad.addColorStop(0, '#110e19');
    innerGrad.addColorStop(0.62, `hsl(${theme.hue}, ${Math.round(theme.sat * 0.42)}%, 12%)`);
    innerGrad.addColorStop(1, `hsl(${theme.hue}, ${Math.max(theme.sat, 45)}%, 26%)`);
  }
  ctx.fillStyle = innerGrad;
  ctx.fill();
  ctx.restore();

  const midRingR = OUTER_RADIUS - RING_THICKNESS / 2;
  ctx.lineWidth = RING_THICKNESS;
  for (let deg = 0; deg < 360; deg++) {
    const startAngle = ((deg - 90) * Math.PI) / 180;
    const endAngle = ((deg - 88.4) * Math.PI) / 180;
    ctx.beginPath();
    ctx.arc(CENTER, CENTER, midRingR, startAngle, endAngle);
    ctx.strokeStyle = `hsl(${deg}, 96%, 52%)`;
    ctx.stroke();
  }
}

function updateKnobAndAccent() {
  const angleRad = ((theme.hue - 90) * Math.PI) / 180;
  const dist = (theme.sat / 100) * KNOB_TRACK_MAX;
  const x = CENTER + Math.cos(angleRad) * dist;
  const y = CENTER + Math.sin(angleRad) * dist;

  wheelKnob.style.left = `${x}px`;
  wheelKnob.style.top = `${y}px`;

  const four = getCurrentFourHex();
  wheelKnob.style.backgroundColor = four.accent;
  siteSwatch.style.backgroundColor = four.accent;
  appPanel.style.setProperty('--accent', four.accent);

  if (document.activeElement !== mainHexInput) {
    mainHexInput.value = four.accent;
  }
}

function handlePointerOnWheel(clientX, clientY) {
  const rect = wheelWrapper.getBoundingClientRect();
  const dx = clientX - (rect.left + CENTER);
  const dy = clientY - (rect.top + CENTER);

  let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
  if (deg < 0) deg += 360;
  const hue = Math.round(deg) % 360;

  const dist = Math.min(Math.hypot(dx, dy), KNOB_TRACK_MAX);
  const sat = Math.round((dist / KNOB_TRACK_MAX) * 100);

  theme.preset = null;
  theme.customColors = null;
  theme.hue = hue;
  theme.sat = sat;
  theme.enabled = true;

  renderUI();
  pushThemeToPage();
}

// -------------------------------------------------------
// On-Page Eyedropper Launcher
// -------------------------------------------------------
function launchOnPageEyedropper(targetSlot) {
  if (!activeTabId) return;
  const baseFour = openDrawer === 'color' ? { ...studioColors } : getCurrentFourHex();
  chrome.runtime.sendMessage({
    type: 'RMX_START_EYEDROPPER',
    tabId: activeTabId,
    windowId: activeWindowId,
    scope: currentScope,
    targetSlot,
    baseFour,
    currentTheme: { ...theme }
  });
  window.close();
}

// -------------------------------------------------------
// 100% In-Popup Custom HSV Color Studio
// -------------------------------------------------------
function drawSVCanvas() {
  const w = svCanvas.width;
  const h = svCanvas.height;

  svCtx.fillStyle = `hsl(${Math.round(pickerHsv.h)}, 100%, 50%)`;
  svCtx.fillRect(0, 0, w, h);

  const satGrad = svCtx.createLinearGradient(0, 0, w, 0);
  satGrad.addColorStop(0, '#ffffff');
  satGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  svCtx.fillStyle = satGrad;
  svCtx.fillRect(0, 0, w, h);

  const valGrad = svCtx.createLinearGradient(0, 0, 0, h);
  valGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
  valGrad.addColorStop(1, '#000000');
  svCtx.fillStyle = valGrad;
  svCtx.fillRect(0, 0, w, h);
}

function renderColorStudio() {
  slotChipBg.style.backgroundColor = studioColors.bg;
  slotChipSurface.style.backgroundColor = studioColors.surface;
  slotChipText.style.backgroundColor = studioColors.text;
  slotChipAccent.style.backgroundColor = studioColors.accent;

  colorSlotTabs.querySelectorAll('.slot-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.slot === activeSlot);
  });

  drawSVCanvas();

  svCursor.style.left = `${clamp(pickerHsv.s * 100, 0, 100)}%`;
  svCursor.style.top = `${clamp((1 - pickerHsv.v) * 100, 0, 100)}%`;
  svCursor.style.backgroundColor = studioColors[activeSlot];

  const huePct = clamp((pickerHsv.h / 360) * 100, 0, 100);
  hueThumb.style.left = `${huePct}%`;
  hueThumb.style.backgroundColor = `hsl(${Math.round(pickerHsv.h)}, 100%, 50%)`;

  const currentHex = studioColors[activeSlot];
  hexPreview.style.backgroundColor = currentHex;
  if (document.activeElement !== hexInput) {
    hexInput.value = currentHex;
  }
}

function selectStudioSlot(slot) {
  activeSlot = slot;
  pickerHsv = hexToHsv(studioColors[slot], pickerHsv.h);
  renderColorStudio();
}

function commitStudioColor(hex, shouldSave = false) {
  const norm = normalizeHex(hex);
  if (!norm) return;
  studioColors[activeSlot] = norm;
  theme.preset = null;
  theme.customColors = { ...studioColors };
  theme.mode = hexLightness(studioColors.bg) >= 50 ? 'light' : 'dark';
  theme.enabled = true;

  renderColorStudio();
  renderUI();
  if (shouldSave) {
    saveAndPushTheme();
  } else {
    pushThemeToPage();
  }
}

function handleSVPointer(clientX, clientY) {
  const rect = svBox.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  pickerHsv.s = clamp((clientX - rect.left) / rect.width, 0, 1);
  pickerHsv.v = clamp(1 - (clientY - rect.top) / rect.height, 0, 1);
  commitStudioColor(hsvToHex(pickerHsv.h, pickerHsv.s, pickerHsv.v), false);
}

function handleHuePointer(clientX) {
  const rect = hueBar.getBoundingClientRect();
  if (!rect.width) return;
  pickerHsv.h = clamp(((clientX - rect.left) / rect.width) * 360, 0, 359.9);
  commitStudioColor(hsvToHex(pickerHsv.h, pickerHsv.s, pickerHsv.v), false);
}

function buildQuickSwatches() {
  quickSwatches.innerHTML = '';
  for (const hex of QUICK_SWATCHES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'q-swatch';
    btn.style.backgroundColor = hex;
    btn.title = hex;
    btn.setAttribute('aria-label', `Pick ${hex}`);
    btn.addEventListener('click', () => {
      pickerHsv = hexToHsv(hex, pickerHsv.h);
      commitStudioColor(hex, true);
    });
    quickSwatches.appendChild(btn);
  }
}

// -------------------------------------------------------
// UI Drawers & Tooltips
// -------------------------------------------------------
function showTooltipFor(el, text) {
  const rect = el.getBoundingClientRect();
  fontTooltip.textContent = text;
  fontTooltip.style.left = `${Math.min(Math.max(rect.left + rect.width / 2, 56), 356)}px`;
  fontTooltip.style.top = `${rect.bottom + 2}px`;
  fontTooltip.classList.remove('hidden');
}

function hideTooltip() {
  fontTooltip.classList.add('hidden');
}

function setOpenDrawer(drawerName) {
  openDrawer = openDrawer === drawerName ? null : drawerName;
  addFontDrawer.classList.toggle('hidden', openDrawer !== 'font');
  colorStudioDrawer.classList.toggle('hidden', openDrawer !== 'color');

  const addFontBtn = fontGrid.querySelector('.add-font-tile');
  if (addFontBtn) addFontBtn.classList.toggle('open', openDrawer === 'font');

  const addOrbBtn = orbsRow.querySelector('.orb-add-btn');
  if (addOrbBtn) addOrbBtn.classList.toggle('open', openDrawer === 'color');

  if (openDrawer === 'font') {
    setStatus('');
    fontNameInput.focus();
  } else if (openDrawer === 'color') {
    studioColors = getCurrentFourHex();
    selectStudioSlot(activeSlot);
  }
}

// -------------------------------------------------------
// Font Grid & Circular Theme Orbs Builders
// -------------------------------------------------------
async function removeCustomFont(fontId) {
  customFonts = customFonts.filter((f) => f.id !== fontId);
  if (theme.font === fontId) theme.font = 'jetbrains';
  await chrome.storage.local.set({ customFonts });
  buildFontGrid();
  renderUI();
  saveAndPushTheme();
}

async function removeCustomPalette(paletteId) {
  customPalettes = customPalettes.filter((p) => p.id !== paletteId);
  if (theme.preset === paletteId) {
    theme.preset = 'royalPurple';
    theme.customColors = null;
  }
  await chrome.storage.local.set({ customPalettes });
  renderedOrbSignature = '';
  buildOrbsRow();
  renderUI();
  saveAndPushTheme();
}

function buildFontGrid() {
  fontGrid.innerHTML = '';

  for (const opt of BUILTIN_FONTS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'font-tile';
    btn.dataset.font = opt.key;
    btn.setAttribute('aria-label', opt.label);
    btn.innerHTML = `<span style="${opt.previewStyle}">Aa</span>`;

    btn.addEventListener('click', () => {
      theme.font = opt.key;
      theme.enabled = true;
      renderUI();
      saveAndPushTheme();
    });
    btn.addEventListener('mouseenter', () => showTooltipFor(btn, opt.label));
    btn.addEventListener('mouseleave', hideTooltip);
    fontGrid.appendChild(btn);
  }

  for (const cf of customFonts) {
    loadCustomFontInPopup(cf);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'font-tile custom-tile';
    btn.dataset.font = cf.id;
    btn.setAttribute('aria-label', cf.name);

    const span = document.createElement('span');
    span.textContent = 'Aa';
    span.style.fontFamily = cf.stack || `'${cf.name}', sans-serif`;
    btn.appendChild(span);

    const rem = document.createElement('span');
    rem.className = 'remove-badge';
    rem.textContent = '×';
    rem.title = `Remove ${cf.name}`;
    rem.addEventListener('click', (e) => {
      e.stopPropagation();
      hideTooltip();
      removeCustomFont(cf.id);
    });
    btn.appendChild(rem);

    btn.addEventListener('click', () => {
      theme.font = cf.id;
      theme.enabled = true;
      renderUI();
      saveAndPushTheme();
    });

    const sourceTag = cf.source === 'upload' ? 'Uploaded' : (cf.source === 'system' ? 'Local' : 'Google');
    btn.addEventListener('mouseenter', () => showTooltipFor(btn, `${cf.name} (${sourceTag})`));
    btn.addEventListener('mouseleave', hideTooltip);
    fontGrid.appendChild(btn);
  }

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = `font-tile add-font-tile${openDrawer === 'font' ? ' open' : ''}`;
  addBtn.setAttribute('aria-label', 'Add your own font');
  addBtn.textContent = '+';
  addBtn.addEventListener('click', () => setOpenDrawer('font'));
  addBtn.addEventListener('mouseenter', () => showTooltipFor(addBtn, 'Add your own font'));
  addBtn.addEventListener('mouseleave', hideTooltip);
  fontGrid.appendChild(addBtn);
}

function buildOrbsRow() {
  const modeKey = theme.mode === 'light' ? 'light' : 'dark';
  const sig = `${modeKey}|${customPalettes.map((p) => p.id).join(',')}`;
  if (renderedOrbSignature === sig) return;
  renderedOrbSignature = sig;

  orbsRow.innerHTML = '';

  for (const preset of MINIMAL_PRESETS) {
    const [topCol, leftCol, rightCol] = preset[modeKey].orb;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'orb-btn';
    btn.dataset.preset = preset.key;
    btn.setAttribute('aria-label', preset.name);
    btn.innerHTML = `
      <span class="orb-disc">
        <span class="orb-top" style="background:${topCol}"></span>
        <span style="background:${leftCol}"></span>
        <span style="background:${rightCol}"></span>
      </span>
    `;

    btn.addEventListener('click', () => {
      theme.preset = preset.key;
      theme.customColors = null;
      theme.hue = preset.hue;
      theme.sat = preset.sat;
      theme.enabled = true;
      if (openDrawer === 'color') {
        studioColors = getCurrentFourHex();
        selectStudioSlot(activeSlot);
      }
      renderUI();
      saveAndPushTheme();
    });

    btn.addEventListener('mouseenter', () => showTooltipFor(btn, preset.name));
    btn.addEventListener('mouseleave', hideTooltip);
    orbsRow.appendChild(btn);
  }

  for (const cp of customPalettes) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'orb-btn custom-orb';
    btn.dataset.preset = cp.id;
    btn.setAttribute('aria-label', cp.name);
    btn.innerHTML = `
      <span class="orb-disc">
        <span class="orb-top" style="background:${cp.bg}"></span>
        <span style="background:${cp.accent}"></span>
        <span style="background:${cp.surface}"></span>
      </span>
    `;

    const rem = document.createElement('span');
    rem.className = 'remove-badge';
    rem.textContent = '×';
    rem.title = `Remove ${cp.name}`;
    rem.addEventListener('click', (e) => {
      e.stopPropagation();
      hideTooltip();
      removeCustomPalette(cp.id);
    });
    btn.appendChild(rem);

    btn.addEventListener('click', () => {
      theme.preset = cp.id;
      theme.customColors = null;
      theme.mode = hexLightness(cp.bg) >= 50 ? 'light' : 'dark';
      theme.enabled = true;
      if (openDrawer === 'color') {
        studioColors = getCurrentFourHex();
        selectStudioSlot(activeSlot);
      }
      renderUI();
      saveAndPushTheme();
    });

    btn.addEventListener('mouseenter', () => showTooltipFor(btn, `${cp.name} (Custom)`));
    btn.addEventListener('mouseleave', hideTooltip);
    orbsRow.appendChild(btn);
  }

  const addOrb = document.createElement('button');
  addOrb.type = 'button';
  addOrb.className = `orb-add-btn${openDrawer === 'color' ? ' open' : ''}`;
  addOrb.setAttribute('aria-label', 'Open built-in 4-color mixer');
  addOrb.innerHTML = PALETTE_PLUS_SVG;
  addOrb.addEventListener('click', () => setOpenDrawer('color'));
  addOrb.addEventListener('mouseenter', () => showTooltipFor(addOrb, 'Custom Color Mixer'));
  addOrb.addEventListener('mouseleave', hideTooltip);
  orbsRow.appendChild(addOrb);
}

function renderUI() {
  const uiMode = theme.mode === 'light' ? 'light' : 'dark';
  appPanel.dataset.uiMode = uiMode;
  document.body.style.backgroundColor = uiMode === 'light' ? '#ffffff' : '#15121e';

  enableToggle.checked = Boolean(theme.enabled);
  activeDot.classList.toggle('on', Boolean(theme.enabled));
  mainControls.classList.toggle('paused', !theme.enabled);

  if (theme.mode === 'dark') {
    modeIcon.innerHTML = SUN_SVG;
    modeText.textContent = 'Light';
    modeBtn.title = 'Switch to Crisp Light mode';
  } else {
    modeIcon.innerHTML = MOON_SVG;
    modeText.textContent = 'Dark';
    modeBtn.title = 'Switch to Dark mode';
  }

  scaleBadge.textContent = `${theme.fontScale}%`;
  fontDecBtn.disabled = theme.fontScale <= 70;
  fontIncBtn.disabled = theme.fontScale >= 160;

  fontGrid.querySelectorAll('.font-tile[data-font]').forEach((tile) => {
    tile.classList.toggle('active', tile.dataset.font === theme.font);
  });

  buildOrbsRow();
  orbsRow.querySelectorAll('.orb-btn[data-preset]').forEach((orb) => {
    orb.classList.toggle('active', Boolean(theme.enabled && !theme.customColors && theme.preset === orb.dataset.preset));
  });

  scopeSiteBtn.classList.toggle('active', currentScope === 'site');
  scopeAllBtn.classList.toggle('active', currentScope === 'all');
  siteLabel.textContent = currentScope === 'all' ? 'All sites' : (currentHost || 'Current site');

  drawWheel();
  updateKnobAndAccent();
}

// -------------------------------------------------------
// Main-Panel Quick Hex & Eyedropper Event Handlers
// -------------------------------------------------------
mainSwatchBtn.addEventListener('click', () => setOpenDrawer('color'));

mainHexInput.addEventListener('input', () => {
  const norm = normalizeHex(mainHexInput.value);
  if (!norm) return;
  const hsl = hexToHsl(norm);
  theme.enabled = true;
  theme.customColors = null;
  if (hsl.s < 8) {
    theme.preset = 'monochrome';
    theme.hue = 0;
    theme.sat = 0;
    theme.mode = hsl.l >= 55 ? 'light' : 'dark';
  } else {
    theme.preset = null;
    theme.hue = hsl.h;
    theme.sat = clamp(Math.max(hsl.s, 28), 28, 100);
  }
  renderUI();
  saveAndPushTheme();
});

mainHexInput.addEventListener('blur', () => {
  mainHexInput.value = getCurrentFourHex().accent;
});

mainEyedropperBtn.addEventListener('click', () => {
  launchOnPageEyedropper('wheel');
});

studioEyedropperBtn.addEventListener('click', () => {
  launchOnPageEyedropper(activeSlot);
});

// -------------------------------------------------------
// Custom Font & In-Popup Color Studio Event Handlers
// -------------------------------------------------------
addFontForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const rawName = sanitizeFontName(fontNameInput.value);
  if (!rawName) {
    setStatus('Type a font name first.', 'err');
    return;
  }

  const existing = customFonts.find((f) => f.name.toLowerCase() === rawName.toLowerCase());
  if (existing) {
    theme.font = existing.id;
    theme.enabled = true;
    renderUI();
    saveAndPushTheme();
    setStatus(`Selected ${existing.name}`, 'ok');
    return;
  }

  addFontSubmitBtn.disabled = true;
  setStatus('Checking Google Fonts…');

  let source = 'system';
  let googleQuery = null;

  try {
    const resp = await chrome.runtime.sendMessage({
      type: 'RMX_FETCH_FONT',
      family: rawName
    });
    if (resp && resp.ok && Array.isArray(resp.faces) && resp.faces.length > 0) {
      source = 'google';
      googleQuery = encodeURIComponent(rawName).replace(/%20/g, '+');
      for (const f of resp.faces) {
        try {
          const ff = new FontFace(f.family, base64ToUint8Array(f.base64), {
            weight: f.weight || '400',
            style: f.style || 'normal'
          });
          await ff.load();
          document.fonts.add(ff);
        } catch {
          // Ignore single face load issue
        }
      }
    }
  } catch {
    source = 'system';
  }

  const isMono = /mono|code|console|courier|hack|inconsolata/i.test(rawName);
  const newFont = {
    id: `custom_${Date.now()}`,
    name: rawName,
    source,
    google: googleQuery,
    stack: `'${rawName}', ${isMono ? 'monospace' : '-apple-system, BlinkMacSystemFont, sans-serif'}`,
    isMono
  };

  customFonts.push(newFont);
  popupLoadedFonts.add(newFont.id);
  await chrome.storage.local.set({ customFonts });

  theme.font = newFont.id;
  theme.enabled = true;
  fontNameInput.value = '';
  addFontSubmitBtn.disabled = false;

  buildFontGrid();
  renderUI();
  await saveAndPushTheme();
  setStatus(source === 'google' ? `Added ${rawName} (Google)` : `Added ${rawName} (Local PC)`, 'ok');
});

openFontImporterBtn.addEventListener('click', () => {
  chrome.tabs.create({ url: chrome.runtime.getURL('importer.html') });
});

colorSlotTabs.querySelectorAll('.slot-tab').forEach((tab) => {
  tab.addEventListener('click', () => selectStudioSlot(tab.dataset.slot));
});

svBox.addEventListener('pointerdown', (e) => {
  isDraggingSV = true;
  svBox.setPointerCapture(e.pointerId);
  handleSVPointer(e.clientX, e.clientY);
});

svBox.addEventListener('pointermove', (e) => {
  if (!isDraggingSV) return;
  handleSVPointer(e.clientX, e.clientY);
});

svBox.addEventListener('pointerup', (e) => {
  if (!isDraggingSV) return;
  isDraggingSV = false;
  if (svBox.hasPointerCapture(e.pointerId)) svBox.releasePointerCapture(e.pointerId);
  saveThemeToStorage();
});

svBox.addEventListener('pointercancel', () => {
  if (!isDraggingSV) return;
  isDraggingSV = false;
  saveThemeToStorage();
});

hueBar.addEventListener('pointerdown', (e) => {
  isDraggingHue = true;
  hueBar.setPointerCapture(e.pointerId);
  handleHuePointer(e.clientX);
});

hueBar.addEventListener('pointermove', (e) => {
  if (!isDraggingHue) return;
  handleHuePointer(e.clientX);
});

hueBar.addEventListener('pointerup', (e) => {
  if (!isDraggingHue) return;
  isDraggingHue = false;
  if (hueBar.hasPointerCapture(e.pointerId)) hueBar.releasePointerCapture(e.pointerId);
  saveThemeToStorage();
});

hueBar.addEventListener('pointercancel', () => {
  if (!isDraggingHue) return;
  isDraggingHue = false;
  saveThemeToStorage();
});

hexInput.addEventListener('input', () => {
  const norm = normalizeHex(hexInput.value);
  if (norm) {
    pickerHsv = hexToHsv(norm, pickerHsv.h);
    commitStudioColor(norm, true);
  }
});

hexInput.addEventListener('blur', () => {
  hexInput.value = studioColors[activeSlot];
});

shuffleColorsBtn.addEventListener('click', () => {
  const pick = SHUFFLE_IDEAS[shuffleIndex % SHUFFLE_IDEAS.length];
  shuffleIndex++;
  studioColors = { ...pick };
  pickerHsv = hexToHsv(studioColors[activeSlot], pickerHsv.h);
  theme.preset = null;
  theme.customColors = { ...studioColors };
  theme.mode = hexLightness(studioColors.bg) >= 50 ? 'light' : 'dark';
  theme.enabled = true;
  renderColorStudio();
  renderUI();
  saveAndPushTheme();
});

savePaletteForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = sanitizeFontName(paletteNameInput.value) || `My Palette ${customPalettes.length + 1}`;
  const newPalette = {
    id: `pal_${Date.now()}`,
    name,
    bg: studioColors.bg,
    surface: studioColors.surface,
    text: studioColors.text,
    accent: studioColors.accent
  };
  customPalettes.push(newPalette);
  await chrome.storage.local.set({ customPalettes });

  theme.preset = newPalette.id;
  theme.customColors = null;
  theme.mode = hexLightness(newPalette.bg) >= 50 ? 'light' : 'dark';
  theme.enabled = true;
  paletteNameInput.value = '';

  renderedOrbSignature = '';
  buildOrbsRow();
  renderUI();
  await saveAndPushTheme();
  setOpenDrawer(null);
});

closeFontDrawerBtn.addEventListener('click', () => setOpenDrawer(null));
closeColorDrawerBtn.addEventListener('click', () => setOpenDrawer(null));

// -------------------------------------------------------
// Messaging & Storage Sync
// -------------------------------------------------------
async function ensureContentScriptAndSend(tabId, payload) {
  try {
    await chrome.tabs.sendMessage(tabId, payload);
  } catch {
    try {
      await chrome.scripting.executeScript({
        target: { tabId },
        files: ['content.js']
      });
      await chrome.tabs.sendMessage(tabId, payload);
    } catch {
      // Restricted page
    }
  }
}

let pushRaf = null;
function pushThemeToPage() {
  if (!activeTabId) return;
  if (pushRaf) cancelAnimationFrame(pushRaf);
  pushRaf = requestAnimationFrame(() => {
    pushRaf = null;
    ensureContentScriptAndSend(activeTabId, {
      type: 'RMX_APPLY_THEME',
      theme: { ...theme },
      customFonts,
      customPalettes
    });
  });
}

async function saveThemeToStorage() {
  if (!currentHost && currentScope === 'site') return;
  const data = await chrome.storage.local.get(['sites', 'globalTheme']);
  const sites = data.sites || {};

  if (currentScope === 'all') {
    await chrome.storage.local.set({ globalTheme: { ...theme } });
  } else {
    sites[currentHost] = { ...theme };
    await chrome.storage.local.set({ sites });
  }
}

async function saveAndPushTheme() {
  pushThemeToPage();
  await saveThemeToStorage();
}

// -------------------------------------------------------
// Main Controls Event Listeners
// -------------------------------------------------------
wheelWrapper.addEventListener('pointerdown', (e) => {
  isDraggingWheel = true;
  wheelWrapper.classList.add('dragging');
  wheelWrapper.setPointerCapture(e.pointerId);
  handlePointerOnWheel(e.clientX, e.clientY);
});

wheelWrapper.addEventListener('pointermove', (e) => {
  if (!isDraggingWheel) return;
  handlePointerOnWheel(e.clientX, e.clientY);
});

wheelWrapper.addEventListener('pointerup', (e) => {
  if (!isDraggingWheel) return;
  isDraggingWheel = false;
  wheelWrapper.classList.remove('dragging');
  if (wheelWrapper.hasPointerCapture(e.pointerId)) {
    wheelWrapper.releasePointerCapture(e.pointerId);
  }
  saveThemeToStorage();
});

wheelWrapper.addEventListener('pointercancel', () => {
  if (!isDraggingWheel) return;
  isDraggingWheel = false;
  wheelWrapper.classList.remove('dragging');
  saveThemeToStorage();
});

wheelWrapper.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') theme.hue = (theme.hue + 10) % 360;
  else if (e.key === 'ArrowLeft') theme.hue = (theme.hue + 350) % 360;
  else if (e.key === 'ArrowUp') theme.sat = Math.min(100, theme.sat + 10);
  else if (e.key === 'ArrowDown') theme.sat = Math.max(0, theme.sat - 10);
  else return;

  e.preventDefault();
  theme.preset = null;
  theme.customColors = null;
  theme.enabled = true;
  renderUI();
  saveAndPushTheme();
});

enableToggle.addEventListener('change', () => {
  theme.enabled = enableToggle.checked;
  renderUI();
  saveAndPushTheme();
});

modeBtn.addEventListener('click', () => {
  theme.mode = theme.mode === 'dark' ? 'light' : 'dark';
  if (theme.customColors || (theme.preset && !MINIMAL_PRESETS.some((p) => p.key === theme.preset))) {
    theme.customColors = null;
    theme.preset = 'royalPurple';
  }
  theme.enabled = true;
  if (openDrawer === 'color') {
    studioColors = getCurrentFourHex();
    selectStudioSlot(activeSlot);
  }
  renderUI();
  saveAndPushTheme();
});

fontDecBtn.addEventListener('click', () => {
  theme.fontScale = Math.max(70, theme.fontScale - 10);
  theme.enabled = true;
  renderUI();
  saveAndPushTheme();
});

fontIncBtn.addEventListener('click', () => {
  theme.fontScale = Math.min(160, theme.fontScale + 10);
  theme.enabled = true;
  renderUI();
  saveAndPushTheme();
});

fontResetBtn.addEventListener('click', () => {
  theme.fontScale = 100;
  renderUI();
  saveAndPushTheme();
});

scopeSiteBtn.addEventListener('click', async () => {
  if (currentScope === 'site') return;
  currentScope = 'site';
  const data = await chrome.storage.local.get(['sites', 'globalTheme']);
  const sites = data.sites || {};
  theme = sites[currentHost]
    ? { ...DEFAULT_THEME, ...sites[currentHost] }
    : (data.globalTheme ? { ...DEFAULT_THEME, ...data.globalTheme } : { ...DEFAULT_THEME });
  renderUI();
});

scopeAllBtn.addEventListener('click', async () => {
  if (currentScope === 'all') return;
  currentScope = 'all';
  const data = await chrome.storage.local.get(['globalTheme']);
  theme = (data.globalTheme && data.globalTheme.enabled)
    ? { ...DEFAULT_THEME, ...data.globalTheme }
    : { ...theme };
  renderUI();
  saveAndPushTheme();
});

resetBtn.addEventListener('click', async () => {
  theme = { ...DEFAULT_THEME, enabled: false };
  const data = await chrome.storage.local.get(['sites', 'globalTheme']);
  const sites = data.sites || {};

  if (currentScope === 'all') {
    await chrome.storage.local.remove('globalTheme');
  } else if (currentHost) {
    delete sites[currentHost];
    await chrome.storage.local.set({ sites });
  }

  renderUI();
  const fallback = currentScope === 'site' && data.globalTheme && data.globalTheme.enabled
    ? data.globalTheme
    : { ...DEFAULT_THEME, enabled: false };
  if (activeTabId) {
    ensureContentScriptAndSend(activeTabId, {
      type: 'RMX_APPLY_THEME',
      theme: fallback,
      customFonts,
      customPalettes
    });
  }
});

closeBtn.addEventListener('click', () => {
  window.close();
});

// -------------------------------------------------------
// Bootstrap
// -------------------------------------------------------
async function init() {
  setupCanvasHiDPI();
  buildQuickSwatches();

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.url) {
    showUnsupported();
    return;
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(tab.url);
  } catch {
    showUnsupported();
    return;
  }

  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    showUnsupported();
    return;
  }

  activeTabId = tab.id;
  activeWindowId = tab.windowId;
  currentHost = parsedUrl.hostname;

  const data = await chrome.storage.local.get(['sites', 'globalTheme', 'customFonts', 'customPalettes']);
  customFonts = Array.isArray(data.customFonts) ? data.customFonts : [];
  customPalettes = Array.isArray(data.customPalettes) ? data.customPalettes : [];
  buildFontGrid();

  const sites = data.sites || {};
  if (sites[currentHost]) {
    currentScope = 'site';
    theme = { ...DEFAULT_THEME, ...sites[currentHost] };
  } else if (data.globalTheme && data.globalTheme.enabled) {
    currentScope = 'all';
    theme = { ...DEFAULT_THEME, ...data.globalTheme };
  } else {
    currentScope = 'site';
    theme = { ...DEFAULT_THEME };
  }

  renderUI();
}

function showUnsupported() {
  unsupportedBanner.classList.remove('hidden');
  mainControls.classList.add('hidden');
  footerBar.classList.add('hidden');
  enableToggle.disabled = true;
}

init();
