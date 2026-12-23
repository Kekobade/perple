// Perple — Background Service Worker
// 1. Updates toolbar icon badge color to match active site theme/preset/custom palette.
// 2. Fetches Google Font .woff2 binaries for CSP-proof loading on strict sites.
// 3. Captures visible tab screenshot for the OS-independent On-Page Eyedropper Loupe.

const PRESET_BADGE_COLORS = {
  royalPurple: '#8b5cf6',
  monochrome: '#6b7280',
  matchaMint: '#10b981',
  nordicIce: '#0ea5e9',
  solarAmber: '#f59e0b',
  coralPeach: '#f97316',
  rosePink: '#f43f5e'
};

const fontCache = new Map();

function getHostname(url) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return parsed.hostname;
  } catch {
    return null;
  }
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

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function fetchGoogleCssWithFallback(family, googleQuery) {
  const encodedFamily = encodeURIComponent(family.trim()).replace(/%20/g, '+');
  const candidates = [];

  if (googleQuery) {
    candidates.push(`https://fonts.googleapis.com/css2?family=${googleQuery}&display=swap`);
  }
  candidates.push(`https://fonts.googleapis.com/css2?family=${encodedFamily}:wght@400;600;700&display=swap`);
  candidates.push(`https://fonts.googleapis.com/css2?family=${encodedFamily}&display=swap`);

  const seenUrls = new Set();
  for (const url of candidates) {
    if (seenUrls.has(url)) continue;
    seenUrls.add(url);
    try {
      const resp = await fetch(url);
      if (resp.ok) {
        const text = await resp.text();
        if (text && text.includes('@font-face')) {
          return text;
        }
      }
    } catch {
      // Try next fallback URL
    }
  }
  return null;
}

async function fetchGoogleFontFaces(family, googleQuery) {
  const cleanFamily = String(family || '').trim();
  if (!cleanFamily) throw new Error('Empty font family');

  const cacheKey = `${cleanFamily.toLowerCase()}|${googleQuery || ''}`;
  if (fontCache.has(cacheKey)) {
    return fontCache.get(cacheKey);
  }

  const cssText = await fetchGoogleCssWithFallback(cleanFamily, googleQuery);
  if (!cssText) {
    throw new Error('Font not found on Google Fonts');
  }

  const blockRegex = /@font-face\s*\{([^}]+)\}/g;
  const blocks = [];
  let match;
  while ((match = blockRegex.exec(cssText)) !== null) {
    const body = match[1];
    const urlMatch = body.match(/url\(([^)]+)\)/);
    if (!urlMatch) continue;
    const fontUrl = urlMatch[1].replace(/['"]/g, '').trim();
    const weightMatch = body.match(/font-weight:\s*([^;]+)/);
    const styleMatch = body.match(/font-style:\s*([^;]+)/);
    const rangeMatch = body.match(/unicode-range:\s*([^;]+)/);

    const unicodeRange = rangeMatch ? rangeMatch[1].trim() : '';
    const isLatin =
      !unicodeRange ||
      unicodeRange.includes('U+0000') ||
      unicodeRange.includes('U+0100') ||
      unicodeRange.includes('U+0020');

    if (isLatin) {
      blocks.push({
        family: cleanFamily,
        url: fontUrl,
        weight: weightMatch ? weightMatch[1].trim() : '400',
        style: styleMatch ? styleMatch[1].trim() : 'normal',
        unicodeRange
      });
    }
  }

  const seen = new Set();
  const uniqueBlocks = blocks.filter((b) => {
    const k = `${b.url}|${b.weight}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });

  const faces = await Promise.all(
    uniqueBlocks.map(async (b) => {
      try {
        const resp = await fetch(b.url);
        if (!resp.ok) return null;
        const buf = await resp.arrayBuffer();
        return {
          family: b.family,
          weight: b.weight,
          style: b.style,
          unicodeRange: b.unicodeRange,
          base64: arrayBufferToBase64(buf)
        };
      } catch {
        return null;
      }
    })
  );

  const validFaces = faces.filter(Boolean);
  if (validFaces.length > 0) {
    fontCache.set(cacheKey, validFaces);
  }
  return validFaces;
}

async function startEyedropperOnTab(msg) {
  const { tabId, windowId, scope, targetSlot, baseFour, currentTheme } = msg;
  if (!tabId) throw new Error('Missing tabId');

  // Small pause so the popup finishes closing before we snapshot the page
  await new Promise((resolve) => setTimeout(resolve, 90));

  const dataUrl = await chrome.tabs.captureVisibleTab(windowId, { format: 'png' });
  const payload = {
    type: 'RMX_START_EYEDROPPER_OVERLAY',
    dataUrl,
    scope: scope || 'site',
    targetSlot: targetSlot || 'wheel',
    baseFour: baseFour || null,
    currentTheme: currentTheme || null
  };

  try {
    await chrome.tabs.sendMessage(tabId, payload);
  } catch {
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ['content.js']
    });
    await chrome.tabs.sendMessage(tabId, payload);
  }
}

async function updateBadgeForTab(tabId, url) {
  if (!tabId || !url) return;
  const host = getHostname(url);
  if (!host) {
    chrome.action.setBadgeText({ tabId, text: '' }).catch(() => {});
    return;
  }

  try {
    const data = await chrome.storage.local.get(['sites', 'globalTheme', 'customPalettes']);
    const sites = data.sites || {};
    const siteTheme = sites[host];
    const activeTheme = (siteTheme && siteTheme.enabled)
      ? siteTheme
      : (data.globalTheme && data.globalTheme.enabled ? data.globalTheme : null);

    if (activeTheme && activeTheme.enabled) {
      let badgeHex = null;
      if (activeTheme.customColors && activeTheme.customColors.accent) {
        badgeHex = activeTheme.customColors.accent;
      } else if (activeTheme.preset && PRESET_BADGE_COLORS[activeTheme.preset]) {
        badgeHex = PRESET_BADGE_COLORS[activeTheme.preset];
      } else if (activeTheme.preset && Array.isArray(data.customPalettes)) {
        const found = data.customPalettes.find((p) => p.id === activeTheme.preset);
        if (found && found.accent) badgeHex = found.accent;
      }
      if (!badgeHex) {
        badgeHex = hslToHex(activeTheme.hue ?? 258, Math.max(activeTheme.sat ?? 72, 55), 54);
      }

      await chrome.action.setBadgeText({ tabId, text: 'ON' });
      await chrome.action.setBadgeBackgroundColor({ tabId, color: badgeHex });
      if (chrome.action.setBadgeTextColor) {
        await chrome.action.setBadgeTextColor({ tabId, color: '#ffffff' });
      }
    } else {
      await chrome.action.setBadgeText({ tabId, text: '' });
    }
  } catch {
    // Tab closed
  }
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (!msg || !msg.type) return;

  if (msg.type === 'RMX_FETCH_FONT' && msg.family) {
    fetchGoogleFontFaces(msg.family, msg.googleQuery || null)
      .then((faces) => sendResponse({ ok: true, faces }))
      .catch((err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }

  if (msg.type === 'RMX_START_EYEDROPPER') {
    startEyedropperOnTab(msg)
      .then(() => sendResponse({ ok: true }))
      .catch((err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }
});

chrome.tabs.onActivated.addListener(async ({ tabId }) => {
  try {
    const tab = await chrome.tabs.get(tabId);
    updateBadgeForTab(tabId, tab.url);
  } catch {
    // Ignore
  }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'loading' || changeInfo.url) {
    updateBadgeForTab(tabId, changeInfo.url || tab.url);
  }
});

chrome.storage.onChanged.addListener(async (changes, area) => {
  if (area !== 'local') return;
  if (!changes.sites && !changes.globalTheme && !changes.customPalettes) return;
  try {
    const tabs = await chrome.tabs.query({ active: true });
    for (const tab of tabs) {
      if (tab.id && tab.url) {
        updateBadgeForTab(tab.id, tab.url);
      }
    }
  } catch {
    // Ignore
  }
});
