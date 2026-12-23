// Perple — Seamless Theme, Font & On-Page Eyedropper Engine
// - Zero video glitches on YouTube, X.com & every site
// - Seamless X.com / Twitter coverage + sharp notification/DM badges
// - Native YouTube Dark & Light mode variable support
// - Built-in OS-independent On-Page Eyedropper with 11x11 magnified pixel loupe

(() => {
  if (window.__PERPLE_ACTIVE__) return;
  window.__PERPLE_ACTIVE__ = true;

  const STYLE_ID = 'rmx-appearance-style';
  const FONT_LINK_ID = 'rmx-appearance-google-font';
  const SHADOW_STYLE_ID = 'rmx-shadow-style';
  const EYEDROPPER_ROOT_ID = 'perple-eyedropper-root';
  const TOAST_ID = 'perple-toast-banner';

  const BUILTIN_FONTS = {
    jetbrains: {
      name: 'JetBrains Mono',
      family: 'JetBrains Mono',
      stack: "'JetBrains Mono', 'Cascadia Code', 'Fira Code', 'Consolas', 'Menlo', monospace",
      google: 'JetBrains+Mono:wght@400;600;700',
      source: 'google',
      isMono: true
    },
    default: {
      name: 'Site Default',
      family: null,
      stack: null,
      google: null,
      source: 'builtin'
    },
    inter: {
      name: 'Inter',
      family: 'Inter',
      stack: "'Inter', 'Segoe UI Variable', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
      google: 'Inter:wght@400;600;700',
      source: 'google'
    },
    lexend: {
      name: 'Lexend Deca',
      family: 'Lexend Deca',
      stack: "'Lexend Deca', 'Century Gothic', 'Avenir Next', 'Trebuchet MS', sans-serif",
      google: 'Lexend+Deca:wght@400;600;700',
      source: 'google'
    },
    merriweather: {
      name: 'Merriweather',
      family: 'Merriweather',
      stack: "'Merriweather', 'Georgia', 'Cambria', 'Times New Roman', serif",
      google: 'Merriweather:wght@400;700',
      source: 'google'
    },
    playfair: {
      name: 'Playfair Display',
      family: 'Playfair Display',
      stack: "'Playfair Display', 'Palatino Linotype', 'Baskerville', 'Georgia', serif",
      google: 'Playfair+Display:wght@400;600;700',
      source: 'google'
    },
    caveat: {
      name: 'Caveat',
      family: 'Caveat',
      stack: "'Caveat', 'Segoe Script', 'Bradley Hand', 'Apple Chancery', cursive",
      google: 'Caveat:wght@500;700',
      source: 'google'
    }
  };

  const MINIMAL_PRESETS = {
    royalPurple: {
      dark: {
        bg: '#120f1e', bgAlpha: 'rgba(18, 15, 30, 0.88)',
        surface: '#1c182e', surfaceHover: '#272140', inputBg: '#161226',
        border: '#342c54', text: '#f4f2ff', textMuted: '#a69ec9',
        accent: '#a78bfa', accentSoft: 'rgba(167, 139, 250, 0.22)', selectionBg: 'rgba(167, 139, 250, 0.36)'
      },
      light: {
        bg: '#fbfaff', bgAlpha: 'rgba(251, 250, 255, 0.90)',
        surface: '#f2effb', surfaceHover: '#e8e2f8', inputBg: '#ffffff',
        border: '#ddd6f2', text: '#1a162b', textMuted: '#5b537a',
        accent: '#7c3aed', accentSoft: 'rgba(124, 58, 237, 0.14)', selectionBg: 'rgba(124, 58, 237, 0.22)'
      }
    },
    monochrome: {
      dark: {
        bg: '#0c0c0e', bgAlpha: 'rgba(12, 12, 14, 0.90)',
        surface: '#18181b', surfaceHover: '#242429', inputBg: '#121215',
        border: '#303036', text: '#f4f4f5', textMuted: '#a1a1aa',
        accent: '#e4e4e7', accentSoft: 'rgba(228, 228, 231, 0.18)', selectionBg: 'rgba(228, 228, 231, 0.30)'
      },
      light: {
        bg: '#ffffff', bgAlpha: 'rgba(255, 255, 255, 0.92)',
        surface: '#f4f4f5', surfaceHover: '#e4e4e7', inputBg: '#ffffff',
        border: '#d4d4d8', text: '#111113', textMuted: '#52525b',
        accent: '#27272a', accentSoft: 'rgba(39, 39, 42, 0.12)', selectionBg: 'rgba(39, 39, 42, 0.20)'
      }
    },
    matchaMint: {
      dark: {
        bg: '#0e1612', bgAlpha: 'rgba(14, 22, 18, 0.88)',
        surface: '#16221c', surfaceHover: '#203128', inputBg: '#121c17',
        border: '#2b4236', text: '#eef8f2', textMuted: '#92b3a1',
        accent: '#34d399', accentSoft: 'rgba(52, 211, 153, 0.20)', selectionBg: 'rgba(52, 211, 153, 0.34)'
      },
      light: {
        bg: '#f9fdfb', bgAlpha: 'rgba(249, 253, 251, 0.90)',
        surface: '#edf7f1', surfaceHover: '#e0f0e6', inputBg: '#ffffff',
        border: '#cfe6d9', text: '#11241a', textMuted: '#4a6b59',
        accent: '#059669', accentSoft: 'rgba(5, 150, 105, 0.14)', selectionBg: 'rgba(5, 150, 105, 0.22)'
      }
    },
    nordicIce: {
      dark: {
        bg: '#0d141d', bgAlpha: 'rgba(13, 20, 29, 0.88)',
        surface: '#15202e', surfaceHover: '#1f2e42', inputBg: '#111a26',
        border: '#2b3e57', text: '#eef6ff', textMuted: '#90acc9',
        accent: '#38bdf8', accentSoft: 'rgba(56, 189, 248, 0.20)', selectionBg: 'rgba(56, 189, 248, 0.34)'
      },
      light: {
        bg: '#f9fcff', bgAlpha: 'rgba(249, 252, 255, 0.90)',
        surface: '#edf4fa', surfaceHover: '#dfebf6', inputBg: '#ffffff',
        border: '#d0dfee', text: '#102030', textMuted: '#4d6680',
        accent: '#0284c7', accentSoft: 'rgba(2, 132, 199, 0.14)', selectionBg: 'rgba(2, 132, 199, 0.22)'
      }
    },
    solarAmber: {
      dark: {
        bg: '#14110d', bgAlpha: 'rgba(20, 17, 13, 0.88)',
        surface: '#1f1b15', surfaceHover: '#2b251c', inputBg: '#191611',
        border: '#3d3427', text: '#fcf7ef', textMuted: '#b8aa95',
        accent: '#fbbf24', accentSoft: 'rgba(251, 191, 36, 0.20)', selectionBg: 'rgba(251, 191, 36, 0.32)'
      },
      light: {
        bg: '#fffdf8', bgAlpha: 'rgba(255, 253, 248, 0.90)',
        surface: '#f8f2e4', surfaceHover: '#f0e6d0', inputBg: '#ffffff',
        border: '#e5d8bc', text: '#241c10', textMuted: '#6e5e46',
        accent: '#d97706', accentSoft: 'rgba(217, 119, 6, 0.14)', selectionBg: 'rgba(217, 119, 6, 0.22)'
      }
    },
    coralPeach: {
      dark: {
        bg: '#16100e', bgAlpha: 'rgba(22, 16, 14, 0.88)',
        surface: '#221916', surfaceHover: '#30231e', inputBg: '#1c1412',
        border: '#423029', text: '#fdf4f0', textMuted: '#bda399',
        accent: '#fb923c', accentSoft: 'rgba(251, 146, 60, 0.20)', selectionBg: 'rgba(251, 146, 60, 0.34)'
      },
      light: {
        bg: '#fffbf9', bgAlpha: 'rgba(255, 251, 249, 0.90)',
        surface: '#faefe9', surfaceHover: '#f3e2d8', inputBg: '#ffffff',
        border: '#e9d3c6', text: '#261712', textMuted: '#73574c',
        accent: '#ea580c', accentSoft: 'rgba(234, 88, 12, 0.14)', selectionBg: 'rgba(234, 88, 12, 0.22)'
      }
    },
    rosePink: {
      dark: {
        bg: '#171018', bgAlpha: 'rgba(23, 16, 24, 0.88)',
        surface: '#231826', surfaceHover: '#312236', inputBg: '#1c131f',
        border: '#44304a', text: '#fcf2f8', textMuted: '#bd9fb5',
        accent: '#fb7185', accentSoft: 'rgba(251, 113, 133, 0.20)', selectionBg: 'rgba(251, 113, 133, 0.34)'
      },
      light: {
        bg: '#fffafd', bgAlpha: 'rgba(255, 250, 253, 0.90)',
        surface: '#faedf3', surfaceHover: '#f4dfe9', inputBg: '#ffffff',
        border: '#ead0dc', text: '#26131d', textMuted: '#755063',
        accent: '#e11d48', accentSoft: 'rgba(225, 29, 72, 0.14)', selectionBg: 'rgba(225, 29, 72, 0.22)'
      }
    }
  };

  const MEDIA_ZONE_SELECTOR = [
    `#${EYEDROPPER_ROOT_ID}`,
    `#${TOAST_ID}`,
    'video',
    '.html5-video-player',
    '#movie_player',
    '#inline-preview-player',
    '#cinematics',
    '#cinematics-container',
    'ytd-player',
    'ytd-video-preview',
    'ytd-thumbnail',
    'yt-thumbnail-view-model',
    '.yt-thumbnail-view-model',
    '.ytThumbnailViewModelHost',
    '.yt-lockup-view-model__content-image',
    'ytd-moving-thumbnail-renderer',
    'ytd-thumbnail-overlay-time-status-renderer',
    'ytd-thumbnail-overlay-resume-playback-renderer',
    'ytd-thumbnail-overlay-toggle-button-renderer',
    'ytd-thumbnail-overlay-hover-text-renderer',
    'yt-thumbnail-hover-overlay-toggle-actions-view-model',
    'yt-thumbnail-overlay-badge-view-model',
    '#hover-overlays',
    '#overlays',
    '.ytp-chrome-top',
    '.ytp-chrome-bottom',
    '.ytp-gradient-top',
    '.ytp-gradient-bottom',
    '.ytp-overlays-container',
    '.ytp-caption-window-container',
    '.ytp-tooltip',
    '.ytp-popup',
    '.ytp-settings-menu',
    'ytd-topbar-logo-renderer',
    '#logo',
    '[data-testid="videoPlayer"]',
    '[data-testid="videoComponent"]',
    '[data-testid="tweetPhoto"]',
    '[data-testid="previewInterstitial"]',
    '[data-testid="card.layoutLarge.media"]',
    '[data-testid="card.layoutSmall.media"]',
    '.video-js',
    '.plyr',
    '.jwplayer',
    '.shaka-video-container',
    '[data-rmx-media-zone="1"]'
  ].join(', ');

  let currentTheme = null;
  let customFontsMap = {};
  let customPalettesMap = {};
  let observer = null;
  let scanTimer = null;
  let resizeTimer = null;
  let rafQueueId = null;
  const pendingQueue = new Set();
  const loadedFonts = new Set();
  const styledShadows = new Set();

  const HOST = window.location.hostname;
  const IS_YOUTUBE = /(^|\.)youtube\.com$/i.test(HOST);
  const IS_TWITTER = /(^|\.)(x|twitter)\.com$/i.test(HOST);

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function sanitizeFontName(name) {
    return String(name || '').replace(/['"\\;{}<>]/g, '').trim();
  }

  function resolveFontDef(fontKey) {
    if (!fontKey || fontKey === 'default') return BUILTIN_FONTS.default;
    if (BUILTIN_FONTS[fontKey]) return BUILTIN_FONTS[fontKey];
    if (customFontsMap[fontKey]) return customFontsMap[fontKey];
    return BUILTIN_FONTS.default;
  }

  function hexToRgb(hex) {
    if (!hex || typeof hex !== 'string') return null;
    const clean = hex.replace('#', '').trim();
    if (clean.length === 3) {
      return {
        r: parseInt(clean[0] + clean[0], 16),
        g: parseInt(clean[1] + clean[1], 16),
        b: parseInt(clean[2] + clean[2], 16)
      };
    }
    if (clean.length === 6) {
      return {
        r: parseInt(clean.slice(0, 2), 16),
        g: parseInt(clean.slice(2, 4), 16),
        b: parseInt(clean.slice(4, 6), 16)
      };
    }
    return null;
  }

  function rgbToHex(r, g, b) {
    const h = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
    return `#${h(r)}${h(g)}${h(b)}`;
  }

  function mixHex(hexA, hexB, weightB) {
    const a = hexToRgb(hexA) || { r: 20, g: 20, b: 30 };
    const b = hexToRgb(hexB) || { r: 255, g: 255, b: 255 };
    const r = Math.round(a.r * (1 - weightB) + b.r * weightB);
    const g = Math.round(a.g * (1 - weightB) + b.g * weightB);
    const bl = Math.round(a.b * (1 - weightB) + b.b * weightB);
    return `rgb(${r}, ${g}, ${bl})`;
  }

  function hexAlpha(hex, alpha) {
    const c = hexToRgb(hex);
    if (!c) return `rgba(18, 15, 30, ${alpha})`;
    return `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha})`;
  }

  function contrastOnColor(colorStr) {
    if (!colorStr) return '#ffffff';
    if (colorStr.startsWith('#')) {
      const c = hexToRgb(colorStr);
      if (!c) return '#ffffff';
      const yiq = (c.r * 299 + c.g * 587 + c.b * 114) / 1000;
      return yiq >= 158 ? '#111113' : '#ffffff';
    }
    const hslMatch = colorStr.match(/hsl\(\s*[\d.]+\s*,\s*[\d.]+%\s*,\s*([\d.]+)%\s*\)/i);
    if (hslMatch) {
      return parseFloat(hslMatch[1]) >= 66 ? '#111113' : '#ffffff';
    }
    return '#ffffff';
  }

  function parseRgba(colorStr) {
    if (!colorStr || colorStr === 'transparent' || colorStr === 'none') return null;
    const match = colorStr.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/i);
    if (!match) return null;
    return {
      r: parseFloat(match[1]),
      g: parseFloat(match[2]),
      b: parseFloat(match[3]),
      a: match[4] !== undefined ? parseFloat(match[4]) : 1
    };
  }

  function rgbToHslFull(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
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

  function rgbToHsl(r, g, b) {
    const full = rgbToHslFull(r, g, b);
    return { s: full.s, l: full.l };
  }

  function isNeutralGradient(bgImage) {
    if (!bgImage || bgImage === 'none') return false;
    if (bgImage.includes('url(')) return false;
    if (!bgImage.includes('gradient(')) return false;
    const colors = bgImage.match(/rgba?\([^)]+\)/gi);
    if (!colors || colors.length === 0) return false;
    for (const c of colors) {
      const rgba = parseRgba(c);
      if (!rgba || rgba.a < 0.05) continue;
      const { s, l } = rgbToHsl(rgba.r, rgba.g, rgba.b);
      if (s > 25 && l > 14 && l < 88) return false;
    }
    return true;
  }

  function buildPaletteFromCustomFour(four) {
    const bgRgb = hexToRgb(four.bg) || { r: 18, g: 15, b: 30 };
    const bgLum = rgbToHsl(bgRgb.r, bgRgb.g, bgRgb.b).l;
    const isDark = bgLum < 50;
    return {
      scheme: isDark ? 'dark' : 'light',
      bg: four.bg,
      bgAlpha: hexAlpha(four.bg, isDark ? 0.88 : 0.90),
      surface: four.surface,
      surfaceHover: mixHex(four.surface, four.text, isDark ? 0.09 : 0.06),
      inputBg: isDark ? mixHex(four.bg, four.surface, 0.5) : '#ffffff',
      border: mixHex(four.surface, four.text, isDark ? 0.16 : 0.14),
      text: four.text,
      textMuted: mixHex(four.text, four.bg, 0.36),
      accent: four.accent,
      accentSoft: hexAlpha(four.accent, isDark ? 0.22 : 0.14),
      selectionBg: hexAlpha(four.accent, isDark ? 0.36 : 0.24)
    };
  }

  function computePalette(theme) {
    if (theme.customColors && theme.customColors.bg && theme.customColors.accent) {
      return buildPaletteFromCustomFour(theme.customColors);
    }

    if (theme.preset && customPalettesMap[theme.preset]) {
      return buildPaletteFromCustomFour(customPalettesMap[theme.preset]);
    }

    const isDark = theme.mode !== 'light';
    const modeKey = isDark ? 'dark' : 'light';

    if (theme.preset && MINIMAL_PRESETS[theme.preset]) {
      return {
        scheme: modeKey,
        ...MINIMAL_PRESETS[theme.preset][modeKey]
      };
    }

    const h = ((Number(theme.hue) || 0) % 360 + 360) % 360;
    const s = clamp(Number(theme.sat) || 0, 0, 100);

    if (isDark) {
      const bgSat = clamp(Math.round(s * 0.44), 0, 46);
      const surfSat = clamp(Math.round(s * 0.40), 0, 42);
      const borderSat = clamp(Math.round(s * 0.32), 0, 34);
      const textSat = clamp(Math.round(s * 0.20), 0, 22);
      const accentSat = s < 8 ? 12 : clamp(Math.round(Math.max(s, 58)), 58, 92);

      return {
        scheme: 'dark',
        bg: `hsl(${h}, ${bgSat}%, 9%)`,
        bgAlpha: `hsla(${h}, ${bgSat}%, 9%, 0.88)`,
        surface: `hsl(${h}, ${surfSat}%, 14%)`,
        surfaceHover: `hsl(${h}, ${surfSat}%, 19%)`,
        inputBg: `hsl(${h}, ${surfSat}%, 12%)`,
        border: `hsl(${h}, ${borderSat}%, 26%)`,
        text: `hsl(${h}, ${textSat}%, 94%)`,
        textMuted: `hsl(${h}, ${textSat}%, 68%)`,
        accent: `hsl(${h}, ${accentSat}%, 70%)`,
        accentSoft: `hsla(${h}, ${accentSat}%, 68%, 0.22)`,
        selectionBg: `hsla(${h}, ${accentSat}%, 60%, 0.36)`
      };
    } else {
      const bgSat = clamp(Math.round(s * 0.28), 0, 26);
      const surfSat = clamp(Math.round(s * 0.34), 0, 32);
      const borderSat = clamp(Math.round(s * 0.28), 0, 28);
      const textSat = clamp(Math.round(s * 0.24), 0, 24);
      const accentSat = s < 8 ? 14 : clamp(Math.round(Math.max(s, 62)), 62, 88);

      return {
        scheme: 'light',
        bg: `hsl(${h}, ${bgSat}%, 98.5%)`,
        bgAlpha: `hsla(${h}, ${bgSat}%, 98.5%, 0.90)`,
        surface: `hsl(${h}, ${surfSat}%, 94%)`,
        surfaceHover: `hsl(${h}, ${surfSat}%, 89%)`,
        inputBg: '#ffffff',
        border: `hsl(${h}, ${borderSat}%, 84%)`,
        text: `hsl(${h}, ${textSat}%, 12%)`,
        textMuted: `hsl(${h}, ${textSat}%, 40%)`,
        accent: `hsl(${h}, ${accentSat}%, 44%)`,
        accentSoft: `hsla(${h}, ${accentSat}%, 46%, 0.14)`,
        selectionBg: `hsla(${h}, ${accentSat}%, 52%, 0.22)`
      };
    }
  }

  function base64ToUint8Array(b64) {
    const bin = atob(b64);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  async function loadWebFont(fontKey) {
    const fontDef = resolveFontDef(fontKey);
    const existingLink = document.getElementById(FONT_LINK_ID);

    if (!fontDef || !fontDef.family || fontDef.source === 'builtin' || fontDef.source === 'system') {
      if (existingLink) existingLink.remove();
      return;
    }

    if (loadedFonts.has(fontKey)) return;

    if (fontDef.source === 'upload' && fontDef.dataBase64) {
      try {
        const bytes = base64ToUint8Array(fontDef.dataBase64);
        const ff = new FontFace(fontDef.family, bytes);
        await ff.load();
        document.fonts.add(ff);
        loadedFonts.add(fontKey);
      } catch {
        // Ignore invalid upload
      }
      return;
    }

    try {
      const resp = await chrome.runtime.sendMessage({
        type: 'RMX_FETCH_FONT',
        family: fontDef.family,
        googleQuery: fontDef.google || null
      });

      if (resp && resp.ok && Array.isArray(resp.faces) && resp.faces.length > 0) {
        const added = await Promise.all(
          resp.faces.map(async (f) => {
            try {
              const bytes = base64ToUint8Array(f.base64);
              const desc = {
                weight: f.weight || '400',
                style: f.style || 'normal'
              };
              if (f.unicodeRange) desc.unicodeRange = f.unicodeRange;
              const ff = new FontFace(f.family, bytes, desc);
              await ff.load();
              document.fonts.add(ff);
              return true;
            } catch {
              return false;
            }
          })
        );
        if (added.some(Boolean)) {
          loadedFonts.add(fontKey);
          return;
        }
      }
    } catch {
      // Fallback below
    }

    if (fontDef.google) {
      const href = `https://fonts.googleapis.com/css2?family=${fontDef.google}&display=swap`;
      if (existingLink && existingLink.getAttribute('href') === href) return;
      if (existingLink) existingLink.remove();

      const link = document.createElement('link');
      link.id = FONT_LINK_ID;
      link.rel = 'stylesheet';
      link.href = href;
      link.onerror = () => link.remove();
      (document.head || document.documentElement).appendChild(link);
    }
  }

  // ---------------------------------------------------------------------------
  // Built-In On-Page Eyedropper with 11x11 Magnified Pixel Loupe
  // (Works on Linux/Wayland/X11/Brave/Chrome/Edge with 0 OS dialog issues!)
  // ---------------------------------------------------------------------------
  function showToast(hex, labelText) {
    const old = document.getElementById(TOAST_ID);
    if (old) old.remove();

    const host = document.createElement('div');
    host.id = TOAST_ID;
    host.style.cssText = 'position:fixed;bottom:22px;right:22px;z-index:2147483647;pointer-events:none;';
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
      <style>
        .pill {
          display: inline-flex; align-items: center; gap: 9px;
          padding: 9px 14px; border-radius: 999px;
          background: #161322; color: #f5f3fa;
          border: 1px solid rgba(255,255,255,0.16);
          box-shadow: 0 12px 32px rgba(0,0,0,0.45);
          font: 600 12.5px/1 Inter, -apple-system, BlinkMacSystemFont, sans-serif;
          opacity: 0; transform: translateY(8px);
          transition: opacity 0.18s ease, transform 0.18s ease;
        }
        .pill.show { opacity: 1; transform: translateY(0); }
        .dot {
          width: 14px; height: 14px; border-radius: 50%;
          border: 2px solid #ffffff; flex-shrink: 0;
        }
        .code { font-family: 'JetBrains Mono', monospace; color: #c4b5fd; }
      </style>
      <div class="pill" id="p">
        <span class="dot" style="background:${hex}"></span>
        <span>Perple ${labelText}:</span>
        <span class="code">${hex}</span>
      </div>
    `;
    document.documentElement.appendChild(host);
    const pill = shadow.getElementById('p');
    requestAnimationFrame(() => pill.classList.add('show'));
    window.setTimeout(() => {
      pill.classList.remove('show');
      window.setTimeout(() => host.remove(), 220);
    }, 2000);
  }

  async function applyPickedEyedropperColor(hex, opts) {
    const slot = opts.targetSlot || 'wheel';
    const scope = opts.scope || 'site';
    const data = await chrome.storage.local.get(['sites', 'globalTheme']);
    const sites = data.sites || {};

    const baseTheme = {
      enabled: true,
      preset: 'royalPurple',
      customColors: null,
      hue: 258,
      sat: 82,
      mode: 'dark',
      font: 'jetbrains',
      fontScale: 100,
      ...(opts.currentTheme || (scope === 'all' ? data.globalTheme : sites[HOST]) || {})
    };

    if (slot === 'wheel') {
      const rgb = hexToRgb(hex) || { r: 167, g: 139, b: 250 };
      const hsl = rgbToHslFull(rgb.r, rgb.g, rgb.b);
      baseTheme.enabled = true;
      baseTheme.preset = null;
      baseTheme.customColors = null;
      if (hsl.s < 8) {
        baseTheme.preset = 'monochrome';
        baseTheme.hue = 0;
        baseTheme.sat = 0;
        baseTheme.mode = hsl.l >= 55 ? 'light' : 'dark';
      } else {
        baseTheme.hue = hsl.h;
        baseTheme.sat = clamp(Math.max(hsl.s, 28), 28, 100);
      }
    } else {
      const four = {
        bg: '#120f1e',
        surface: '#1c182e',
        text: '#f4f2ff',
        accent: '#a78bfa',
        ...(opts.baseFour || baseTheme.customColors || {})
      };
      four[slot] = hex;
      const bgRgb = hexToRgb(four.bg) || { r: 18, g: 15, b: 30 };
      const bgLum = rgbToHsl(bgRgb.r, bgRgb.g, bgRgb.b).l;
      baseTheme.enabled = true;
      baseTheme.preset = null;
      baseTheme.customColors = four;
      baseTheme.mode = bgLum >= 50 ? 'light' : 'dark';
    }

    if (scope === 'all') {
      await chrome.storage.local.set({ globalTheme: baseTheme });
    } else {
      sites[HOST] = baseTheme;
      await chrome.storage.local.set({ sites });
    }

    applyTheme(baseTheme);
    const slotNames = { wheel: 'Theme', bg: 'Base', surface: 'Surface', text: 'Text', accent: 'Accent' };
    showToast(hex, slotNames[slot] || 'Color');
  }

  function launchEyedropperOverlay(opts) {
    const existing = document.getElementById(EYEDROPPER_ROOT_ID);
    if (existing) existing.remove();

    const img = new Image();
    img.onload = () => {
      const offCanvas = document.createElement('canvas');
      offCanvas.width = img.naturalWidth || window.innerWidth;
      offCanvas.height = img.naturalHeight || window.innerHeight;
      const offCtx = offCanvas.getContext('2d', { willReadFrequently: true });
      offCtx.drawImage(img, 0, 0);

      const root = document.createElement('div');
      root.id = EYEDROPPER_ROOT_ID;
      root.style.cssText = 'position:fixed;inset:0;z-index:2147483647;cursor:crosshair;';
      const shadow = root.attachShadow({ mode: 'open' });

      const slotNames = { wheel: 'Theme Color', bg: 'Base Color', surface: 'Surface Color', text: 'Text Color', accent: 'Accent Color' };
      const targetLabel = slotNames[opts.targetSlot] || 'Theme Color';

      shadow.innerHTML = `
        <style>
          .backdrop {
            position: fixed; inset: 0; cursor: crosshair;
            background: transparent;
          }
          .banner {
            position: fixed; top: 16px; left: 50%; transform: translateX(-50%);
            display: inline-flex; align-items: center; gap: 10px;
            padding: 8px 16px; border-radius: 999px;
            background: rgba(20, 17, 30, 0.94); color: #f5f3fa;
            border: 1px solid rgba(167, 139, 250, 0.45);
            box-shadow: 0 10px 30px rgba(0,0,0,0.45);
            font: 500 12.5px/1 Inter, -apple-system, BlinkMacSystemFont, sans-serif;
            pointer-events: none;
          }
          .banner strong { color: #c4b5fd; font-weight: 600; }
          .banner kbd {
            padding: 2px 6px; border-radius: 5px;
            background: rgba(255,255,255,0.12); font-size: 11px;
          }
          .loupe {
            position: fixed; left: -300px; top: -300px;
            width: 132px; display: flex; flex-direction: column; align-items: center;
            pointer-events: none;
          }
          .ring {
            width: 116px; height: 116px; border-radius: 50%; overflow: hidden;
            border: 3px solid #ffffff;
            box-shadow: 0 8px 26px rgba(0,0,0,0.55), 0 0 0 2px rgba(20,17,30,0.65);
            background: #14111e;
          }
          canvas { display: block; width: 116px; height: 116px; image-rendering: pixelated; }
          .readout {
            margin-top: 7px; display: inline-flex; align-items: center; gap: 6px;
            padding: 4px 10px; border-radius: 999px;
            background: #14111e; color: #ffffff;
            border: 1px solid rgba(255,255,255,0.2);
            box-shadow: 0 4px 14px rgba(0,0,0,0.45);
            font: 600 11.5px/1 'JetBrains Mono', monospace;
          }
          .swatch {
            width: 11px; height: 11px; border-radius: 50%;
            border: 1.5px solid rgba(255,255,255,0.85);
          }
        </style>
        <div class="backdrop" id="backdrop"></div>
        <div class="banner">
          <span>Perple Eyedropper · Picking <strong>${targetLabel}</strong></span>
          <span>Click any pixel · <kbd>Esc</kbd> cancel</span>
        </div>
        <div class="loupe" id="loupe">
          <div class="ring"><canvas id="loupeCanvas" width="116" height="116"></canvas></div>
          <div class="readout"><span class="swatch" id="swatch"></span><span id="hexText">#a78bfa</span></div>
        </div>
      `;

      document.documentElement.appendChild(root);

      const backdrop = shadow.getElementById('backdrop');
      const loupe = shadow.getElementById('loupe');
      const loupeCanvas = shadow.getElementById('loupeCanvas');
      const loupeCtx = loupeCanvas.getContext('2d');
      const swatch = shadow.getElementById('swatch');
      const hexText = shadow.getElementById('hexText');

      let lastHex = '#a78bfa';

      function sampleAt(clientX, clientY) {
        const px = clamp(Math.round((clientX / window.innerWidth) * offCanvas.width), 0, offCanvas.width - 1);
        const py = clamp(Math.round((clientY / window.innerHeight) * offCanvas.height), 0, offCanvas.height - 1);

        const pixel = offCtx.getImageData(px, py, 1, 1).data;
        lastHex = rgbToHex(pixel[0], pixel[1], pixel[2]);

        // Draw 11x11 pixel grid zoomed smoothly into 116x116 loupe
        const half = 5;
        const gridSize = half * 2 + 1;
        loupeCtx.imageSmoothingEnabled = false;
        loupeCtx.fillStyle = '#14111e';
        loupeCtx.fillRect(0, 0, 116, 116);
        loupeCtx.drawImage(
          offCanvas,
          px - half, py - half, gridSize, gridSize,
          0, 0, 116, 116
        );

        // Draw crisp center pixel crosshair box
        const cell = 116 / gridSize;
        const cx = half * cell;
        const cy = half * cell;
        loupeCtx.strokeStyle = 'rgba(0,0,0,0.85)';
        loupeCtx.lineWidth = 2.5;
        loupeCtx.strokeRect(cx, cy, cell, cell);
        loupeCtx.strokeStyle = '#ffffff';
        loupeCtx.lineWidth = 1.2;
        loupeCtx.strokeRect(cx + 0.5, cy + 0.5, cell - 1, cell - 1);

        swatch.style.backgroundColor = lastHex;
        hexText.textContent = lastHex;

        // Position loupe cleanly without clipping off screen edges
        const offsetX = clientX + 150 > window.innerWidth ? -144 : 18;
        const offsetY = clientY + 165 > window.innerHeight ? -156 : 18;
        loupe.style.left = `${clientX + offsetX}px`;
        loupe.style.top = `${clientY + offsetY}px`;
      }

      function cleanup() {
        window.removeEventListener('keydown', onKeyDown, true);
        root.remove();
      }

      function onKeyDown(e) {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          cleanup();
        }
      }

      backdrop.addEventListener('pointermove', (e) => {
        sampleAt(e.clientX, e.clientY);
      });

      backdrop.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        sampleAt(e.clientX, e.clientY);
        const picked = lastHex;
        cleanup();
        applyPickedEyedropperColor(picked, opts);
      });

      backdrop.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        cleanup();
      });

      window.addEventListener('keydown', onKeyDown, true);
    };
    img.src = opts.dataUrl;
  }

  function isInsideMediaZone(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.tagName === 'VIDEO') return true;
    try {
      if (el.matches(MEDIA_ZONE_SELECTOR) || el.closest(MEDIA_ZONE_SELECTOR)) {
        return true;
      }
    } catch {
      // Ignore
    }
    return false;
  }

  function shieldVideoElement(videoEl) {
    if (!videoEl || videoEl.nodeType !== 1) return;
    let wrapper = videoEl.parentElement;
    const vRect = videoEl.getBoundingClientRect();
    let bestWrapper = wrapper;

    for (let depth = 0; depth < 4 && wrapper; depth++) {
      const tag = wrapper.tagName;
      if (tag === 'BODY' || tag === 'HTML' || tag === 'MAIN' || tag === 'ARTICLE' || tag === 'SECTION') {
        break;
      }
      if (vRect.width > 40 && vRect.height > 40) {
        const wRect = wrapper.getBoundingClientRect();
        if (wRect.width <= vRect.width * 1.25 && wRect.height <= vRect.height * 1.35) {
          bestWrapper = wrapper;
        } else {
          break;
        }
      } else {
        bestWrapper = wrapper;
      }
      wrapper = wrapper.parentElement;
    }

    if (bestWrapper && bestWrapper.nodeType === 1 && bestWrapper.tagName !== 'BODY') {
      bestWrapper.dataset.rmxMediaZone = '1';
      delete bestWrapper.dataset.rmxSurface;
      delete bestWrapper.dataset.rmxClearGrad;
      const tagged = bestWrapper.querySelectorAll('[data-rmx-surface], [data-rmx-clear-grad]');
      for (const child of tagged) {
        delete child.dataset.rmxSurface;
        delete child.dataset.rmxClearGrad;
      }
    }
  }

  function buildStylesheet(theme) {
    const p = computePalette(theme);
    const fontDef = resolveFontDef(theme.font);
    const scaleNum = clamp(Number(theme.fontScale) || 100, 70, 160) / 100;
    const isMono = Boolean(fontDef && fontDef.isMono);
    const isLight = p.scheme === 'light';

    let css = `
:root,
html.rmx-theme-active {
  --rmx-bg: ${p.bg};
  --rmx-bg-alpha: ${p.bgAlpha};
  --rmx-surface: ${p.surface};
  --rmx-surface-hover: ${p.surfaceHover};
  --rmx-input-bg: ${p.inputBg};
  --rmx-border: ${p.border};
  --rmx-text: ${p.text};
  --rmx-text-muted: ${p.textMuted};
  --rmx-accent: ${p.accent};
  --rmx-on-accent: ${contrastOnColor(p.accent)};
  --rmx-accent-soft: ${p.accentSoft};
  --rmx-selection-bg: ${p.selectionBg};
  --rmx-font-scale: ${scaleNum};
  color-scheme: ${p.scheme} !important;
}

html.rmx-theme-active,
html.rmx-theme-active body {
  background-color: var(--rmx-bg) !important;
  color: var(--rmx-text) !important;
  min-height: 100vh;
}

html.rmx-theme-active main,
html.rmx-theme-active article,
html.rmx-theme-active aside,
html.rmx-theme-active nav,
html.rmx-theme-active header,
html.rmx-theme-active footer,
html.rmx-theme-active section,
html.rmx-theme-active dialog {
  border-color: var(--rmx-border) !important;
}

html.rmx-theme-active [data-rmx-surface="base"]:not([data-rmx-media-zone="1"]) {
  background-color: var(--rmx-bg) !important;
  border-color: var(--rmx-border) !important;
}

html.rmx-theme-active [data-rmx-surface="elevated"]:not([data-rmx-media-zone="1"]) {
  background-color: var(--rmx-surface) !important;
  border-color: var(--rmx-border) !important;
}

html.rmx-theme-active [data-rmx-surface="translucent"]:not([data-rmx-media-zone="1"]) {
  background-color: var(--rmx-bg-alpha) !important;
  border-color: var(--rmx-border) !important;
}

html.rmx-theme-active [data-rmx-clear-grad="1"]:not([data-rmx-media-zone="1"]) {
  background-image: none !important;
}

html.rmx-theme-active table,
html.rmx-theme-active thead,
html.rmx-theme-active tbody,
html.rmx-theme-active tr,
html.rmx-theme-active td,
html.rmx-theme-active th {
  background-color: transparent !important;
  border-color: var(--rmx-border) !important;
  color: var(--rmx-text) !important;
}

html.rmx-theme-active thead tr,
html.rmx-theme-active th {
  background-color: var(--rmx-surface) !important;
}

html.rmx-theme-active pre,
html.rmx-theme-active code,
html.rmx-theme-active blockquote {
  background-color: var(--rmx-surface) !important;
  border-color: var(--rmx-border) !important;
  color: var(--rmx-text) !important;
}

html.rmx-theme-active input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]),
html.rmx-theme-active textarea,
html.rmx-theme-active select {
  background-color: var(--rmx-input-bg) !important;
  color: var(--rmx-text) !important;
  border-color: var(--rmx-border) !important;
}

html.rmx-theme-active input::placeholder,
html.rmx-theme-active textarea::placeholder {
  color: var(--rmx-text-muted) !important;
}

html.rmx-theme-active input:focus,
html.rmx-theme-active textarea:focus,
html.rmx-theme-active select:focus {
  border-color: var(--rmx-accent) !important;
  outline-color: var(--rmx-accent) !important;
}

html.rmx-theme-active p,
html.rmx-theme-active h1,
html.rmx-theme-active h2,
html.rmx-theme-active h3,
html.rmx-theme-active h4,
html.rmx-theme-active h5,
html.rmx-theme-active h6,
html.rmx-theme-active li,
html.rmx-theme-active dt,
html.rmx-theme-active dd,
html.rmx-theme-active label,
html.rmx-theme-active figcaption,
html.rmx-theme-active strong,
html.rmx-theme-active em,
html.rmx-theme-active small,
html.rmx-theme-active [data-rmx-surface="base"],
html.rmx-theme-active [data-rmx-surface="elevated"],
html.rmx-theme-active [data-rmx-surface="translucent"] {
  color: var(--rmx-text) !important;
}

html.rmx-theme-active span:not([data-rmx-preserve-color="1"]):not(.ytp-caption-segment) {
  color: inherit;
}

html.rmx-theme-active :where(a:not([role="button"]):not([data-rmx-vivid="1"])) {
  color: var(--rmx-accent) !important;
}

html.rmx-theme-active h1 a,
html.rmx-theme-active h2 a,
html.rmx-theme-active h3 a,
html.rmx-theme-active h4 a,
html.rmx-theme-active [role="heading"] a,
html.rmx-theme-active a#video-title,
html.rmx-theme-active a#video-title-link,
html.rmx-theme-active a.yt-lockup-metadata-view-model__title {
  color: var(--rmx-text) !important;
}

html.rmx-theme-active h1 a:hover,
html.rmx-theme-active h2 a:hover,
html.rmx-theme-active h3 a:hover,
html.rmx-theme-active h4 a:hover,
html.rmx-theme-active [role="heading"] a:hover,
html.rmx-theme-active a#video-title:hover,
html.rmx-theme-active a#video-title-link:hover,
html.rmx-theme-active a.yt-lockup-metadata-view-model__title:hover {
  color: var(--rmx-accent) !important;
}

html.rmx-theme-active hr {
  border-color: var(--rmx-border) !important;
  background-color: var(--rmx-border) !important;
}

html.rmx-theme-active svg[data-rmx-mono-svg="1"] {
  color: var(--rmx-text) !important;
}

html.rmx-theme-active ::selection {
  background-color: var(--rmx-selection-bg) !important;
  color: var(--rmx-text) !important;
}

html.rmx-theme-active ::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
html.rmx-theme-active ::-webkit-scrollbar-track {
  background: var(--rmx-bg);
}
html.rmx-theme-active ::-webkit-scrollbar-thumb {
  background: var(--rmx-border);
  border-radius: 6px;
}
html.rmx-theme-active ::-webkit-scrollbar-thumb:hover {
  background: var(--rmx-accent);
}
`;

    if (IS_TWITTER) {
      css += `
html.rmx-theme-active,
html.rmx-theme-active body,
html.rmx-theme-active #react-root,
html.rmx-theme-active header[role="banner"],
html.rmx-theme-active main[role="main"],
html.rmx-theme-active [data-testid="primaryColumn"],
html.rmx-theme-active [data-testid="sidebarColumn"],
html.rmx-theme-active [data-testid="topNavBar"],
html.rmx-theme-active [data-testid="DMDrawer"],
html.rmx-theme-active [data-testid="cellInnerDiv"],
html.rmx-theme-active article[data-testid="tweet"] {
  background-color: var(--rmx-bg) !important;
  border-color: var(--rmx-border) !important;
}

html.rmx-theme-active .r-kemksi,
html.rmx-theme-active .r-14lw9ot,
html.rmx-theme-active .r-1h3ijdo {
  background-color: var(--rmx-bg) !important;
}

html.rmx-theme-active .r-5zmot,
html.rmx-theme-active .r-g2wdr4,
html.rmx-theme-active .r-1e5uvyk,
html.rmx-theme-active [data-testid="primaryColumn"] div:has(> nav[role="navigation"]),
html.rmx-theme-active [data-testid="primaryColumn"] div:has(> div > nav[role="navigation"]),
html.rmx-theme-active [data-testid="primaryColumn"] nav[role="navigation"]:has([role="tablist"]),
html.rmx-theme-active [data-testid="primaryColumn"] [role="tablist"],
html.rmx-theme-active [data-testid="primaryColumn"] div:has(> [role="tablist"]) {
  background-color: var(--rmx-bg-alpha) !important;
}

html.rmx-theme-active [data-testid="primaryColumn"] [role="tab"] {
  background-color: transparent !important;
}

html.rmx-theme-active [data-testid="primaryColumn"] [role="tab"][aria-selected="true"] span {
  color: var(--rmx-text) !important;
}

html.rmx-theme-active [data-testid="primaryColumn"] [role="tab"][aria-selected="false"] span {
  color: var(--rmx-text-muted) !important;
}

html.rmx-theme-active [data-testid="primaryColumn"] [role="tab"][aria-selected="true"] div[style*="background-color"],
html.rmx-theme-active [data-testid="primaryColumn"] [role="tab"][aria-selected="true"] .r-l5o3uw {
  background-color: var(--rmx-accent) !important;
}

html.rmx-theme-active [role="dialog"],
html.rmx-theme-active [role="menu"],
html.rmx-theme-active [data-testid="Dropdown"],
html.rmx-theme-active [data-testid="HoverCard"],
html.rmx-theme-active [data-testid="TypeaheadDropdown"],
html.rmx-theme-active [data-testid="sidebarColumn"] section,
html.rmx-theme-active [data-testid="sidebarColumn"] aside,
html.rmx-theme-active [data-testid="card.wrapper"] {
  background-color: var(--rmx-surface) !important;
  border-color: var(--rmx-border) !important;
}

html.rmx-theme-active [data-testid="SearchBox_Search_Input"],
html.rmx-theme-active [data-testid="SearchBox_Search_Input_label"] {
  background-color: var(--rmx-input-bg) !important;
  border-color: var(--rmx-border) !important;
  color: var(--rmx-text) !important;
}

html.rmx-theme-active header[role="banner"] h1 a,
html.rmx-theme-active header[role="banner"] h1 svg,
html.rmx-theme-active header[role="banner"] nav a,
html.rmx-theme-active header[role="banner"] nav a svg,
html.rmx-theme-active header[role="banner"] [role="button"] svg {
  color: var(--rmx-text) !important;
}

html.rmx-theme-active header[role="banner"] nav a:hover,
html.rmx-theme-active header[role="banner"] nav a:hover svg,
html.rmx-theme-active header[role="banner"] nav a[aria-current="page"],
html.rmx-theme-active header[role="banner"] nav a[aria-current="page"] svg {
  color: var(--rmx-accent) !important;
}

html.rmx-theme-active header[role="banner"] [aria-live="polite"],
html.rmx-theme-active header[role="banner"] [aria-label*="unread" i],
html.rmx-theme-active header[role="banner"] nav a .r-l5o3uw,
html.rmx-theme-active header[role="banner"] nav a .r-1vtznih,
html.rmx-theme-active [data-testid="AppTabBar_Notifications_Link"] [aria-live="polite"],
html.rmx-theme-active [data-testid="AppTabBar_DirectMessage_Link"] [aria-live="polite"] {
  background-color: var(--rmx-accent) !important;
  color: var(--rmx-on-accent) !important;
  border-color: var(--rmx-bg) !important;
  opacity: 1 !important;
  visibility: visible !important;
  z-index: 2;
}

html.rmx-theme-active header[role="banner"] [aria-live="polite"] *,
html.rmx-theme-active header[role="banner"] [aria-label*="unread" i] *,
html.rmx-theme-active header[role="banner"] nav a .r-l5o3uw *,
html.rmx-theme-active header[role="banner"] nav a .r-1vtznih *,
html.rmx-theme-active [data-testid="AppTabBar_Notifications_Link"] [aria-live="polite"] *,
html.rmx-theme-active [data-testid="AppTabBar_DirectMessage_Link"] [aria-live="polite"] * {
  color: var(--rmx-on-accent) !important;
  background-color: transparent !important;
  opacity: 1 !important;
  visibility: visible !important;
}

html.rmx-theme-active [data-testid="tweetText"],
html.rmx-theme-active [data-testid="User-Name"] > div:first-child span {
  color: var(--rmx-text) !important;
}

html.rmx-theme-active [data-testid="User-Name"] a[tabindex="-1"] span,
html.rmx-theme-active time {
  color: var(--rmx-text-muted) !important;
}

html.rmx-theme-active [role="group"] button,
html.rmx-theme-active [role="group"] button svg {
  color: var(--rmx-text-muted) !important;
}

html.rmx-theme-active [role="group"] button:hover,
html.rmx-theme-active [role="group"] button:hover svg {
  color: var(--rmx-accent) !important;
}

html.rmx-theme-active [data-testid="tweetText"] a {
  color: var(--rmx-accent) !important;
}

html.rmx-theme-active .r-1kqtdi0,
html.rmx-theme-active .r-1igl3o0,
html.rmx-theme-active .r-2llsf,
html.rmx-theme-active .r-1bnu78o {
  border-color: var(--rmx-border) !important;
}

html.rmx-theme-active [data-testid="SideNav_NewTweet_Button"],
html.rmx-theme-active [data-testid="tweetButtonInline"],
html.rmx-theme-active [data-testid="tweetButton"] {
  background-color: var(--rmx-accent) !important;
  color: var(--rmx-on-accent) !important;
}

html.rmx-theme-active [data-testid="SideNav_NewTweet_Button"] *,
html.rmx-theme-active [data-testid="tweetButtonInline"] *,
html.rmx-theme-active [data-testid="tweetButton"] * {
  color: var(--rmx-on-accent) !important;
}
`;
    }

    if (IS_YOUTUBE) {
      const layer10 = isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.10)';
      const hoverLayer = isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.09)';

      css += `
html.rmx-theme-active,
html.rmx-theme-active [dark],
html.rmx-theme-active [light],
html.rmx-theme-active ytd-app,
html.rmx-theme-active #page-manager {
  --yt-spec-base-background: var(--rmx-bg) !important;
  --yt-spec-raised-background: var(--rmx-surface) !important;
  --yt-spec-menu-background: var(--rmx-surface) !important;
  --yt-spec-inverted-background: var(--rmx-text) !important;
  --yt-spec-text-primary-inverse: var(--rmx-bg) !important;
  --yt-spec-additive-background: ${hoverLayer} !important;
  --yt-spec-badge-chip-background: var(--rmx-surface) !important;
  --yt-spec-button-chip-background-hover: var(--rmx-surface-hover) !important;
  --yt-spec-general-background-a: var(--rmx-bg) !important;
  --yt-spec-general-background-b: var(--rmx-bg) !important;
  --yt-spec-general-background-c: var(--rmx-surface) !important;
  --yt-spec-text-primary: var(--rmx-text) !important;
  --yt-spec-text-secondary: var(--rmx-text-muted) !important;
  --yt-spec-text-disabled: var(--rmx-text-muted) !important;
  --yt-spec-wordmark-text: var(--rmx-text) !important;
  --yt-spec-icon-active-other: var(--rmx-text) !important;
  --yt-spec-icon-inactive: var(--rmx-text-muted) !important;
  --yt-spec-brand-icon-active: var(--rmx-accent) !important;
  --yt-spec-brand-icon-inactive: var(--rmx-text-muted) !important;
  --yt-spec-10-percent-layer: ${layer10} !important;
  --yt-spec-outline: var(--rmx-border) !important;
  --yt-spec-touch-response: ${layer10} !important;
  --yt-spec-call-to-action: var(--rmx-accent) !important;
  --yt-spec-themed-blue: var(--rmx-accent) !important;
  --ytd-searchbox-background: var(--rmx-input-bg) !important;
  --ytd-searchbox-legacy-border-color: var(--rmx-border) !important;
  --ytd-searchbox-legacy-button-color: var(--rmx-surface) !important;
  --ytd-searchbox-legacy-button-border-color: var(--rmx-border) !important;
  --ytd-searchbox-text-color: var(--rmx-text) !important;
}

html.rmx-theme-active ytd-masthead,
html.rmx-theme-active #masthead-container,
html.rmx-theme-active #frosted-glass,
html.rmx-theme-active ytd-feed-filter-chip-bar-renderer,
html.rmx-theme-active #chips-wrapper,
html.rmx-theme-active ytd-mini-guide-renderer,
html.rmx-theme-active ytd-mini-guide-entry-renderer,
html.rmx-theme-active #guide-content,
html.rmx-theme-active tp-yt-app-drawer #contentContainer,
html.rmx-theme-active ytd-app {
  background-color: var(--rmx-bg) !important;
}

html.rmx-theme-active yt-chip-cloud-chip-renderer[chip-style="STYLE_DEFAULT"]:not([selected]) {
  background-color: var(--rmx-surface) !important;
  color: var(--rmx-text) !important;
}

html.rmx-theme-active yt-chip-cloud-chip-renderer[selected] {
  background-color: var(--rmx-accent) !important;
  color: var(--rmx-on-accent) !important;
}

html.rmx-theme-active yt-chip-cloud-chip-renderer[selected] * {
  color: var(--rmx-on-accent) !important;
}

html.rmx-theme-active ytd-masthead yt-icon,
html.rmx-theme-active ytd-mini-guide-renderer yt-icon,
html.rmx-theme-active #guide-content yt-icon,
html.rmx-theme-active ytd-masthead button,
html.rmx-theme-active ytd-searchbox button {
  color: var(--rmx-text) !important;
}

html.rmx-theme-active .ytSearchboxComponentInputBox {
  background-color: var(--rmx-input-bg) !important;
  border-color: var(--rmx-border) !important;
}

html.rmx-theme-active .ytSearchboxComponentSearchButton {
  background-color: var(--rmx-surface) !important;
  border-color: var(--rmx-border) !important;
  color: var(--rmx-text) !important;
}

html.rmx-theme-active ytd-feed-filter-chip-bar-renderer #right-arrow-button,
html.rmx-theme-active ytd-feed-filter-chip-bar-renderer #left-arrow-button {
  background-color: var(--rmx-bg) !important;
}

html.rmx-theme-active ytd-feed-filter-chip-bar-renderer #right-arrow::before {
  background: linear-gradient(to left, var(--rmx-bg) 25%, transparent 100%) !important;
}

html.rmx-theme-active ytd-feed-filter-chip-bar-renderer #left-arrow::after {
  background: linear-gradient(to right, var(--rmx-bg) 25%, transparent 100%) !important;
}

html.rmx-theme-active #metadata-line,
html.rmx-theme-active .yt-content-metadata-view-model__metadata-row,
html.rmx-theme-active .yt-content-metadata-view-model__metadata-text,
html.rmx-theme-active ytd-channel-name a {
  color: var(--rmx-text-muted) !important;
}

html.rmx-theme-active ytd-channel-name a:hover {
  color: var(--rmx-accent) !important;
}
`;
    }

    if (fontDef && fontDef.stack) {
      const codeSelector = isMono ? ', html.rmx-font-active pre, html.rmx-font-active code' : '';
      css += `
html.rmx-font-active body,
html.rmx-font-active p,
html.rmx-font-active h1,
html.rmx-font-active h2,
html.rmx-font-active h3,
html.rmx-font-active h4,
html.rmx-font-active h5,
html.rmx-font-active h6,
html.rmx-font-active a,
html.rmx-font-active li,
html.rmx-font-active dt,
html.rmx-font-active dd,
html.rmx-font-active td,
html.rmx-font-active th,
html.rmx-font-active label,
html.rmx-font-active input,
html.rmx-font-active textarea,
html.rmx-font-active select,
html.rmx-font-active button:not(.ytp-button),
html.rmx-font-active blockquote,
html.rmx-font-active figcaption,
html.rmx-font-active article,
html.rmx-font-active section,
html.rmx-font-active main,
html.rmx-font-active div:not(.html5-video-player):not([class^="ytp-"]):not(.yt-spec-icon-shape):not([data-rmx-media-zone="1"]):not(#${EYEDROPPER_ROOT_ID}):not(#${TOAST_ID}),
html.rmx-font-active strong,
html.rmx-font-active em,
html.rmx-font-active small,
html.rmx-font-active i:not([class]),
html.rmx-font-active span:not([class*="icon" i]):not([class*="fa-" i]):not([class*="material" i]):not([class*="glyph" i]):not([class*="codicon" i]):not([class*="bi-" i]):not([class*="ri-" i]):not([class*="ti-" i]):not([class^="ytp-"]):not([aria-hidden="true"])${codeSelector} {
  font-family: ${fontDef.stack} !important;
}
`;
    }

    if (scaleNum !== 1) {
      css += `
html.rmx-scale-active [data-rmx-text="1"] {
  font-size: calc(var(--rmx-base-fs) * var(--rmx-font-scale)) !important;
}
`;
    }

    return css;
  }

  function buildShadowStylesheet(theme) {
    const p = computePalette(theme);
    const fontDef = resolveFontDef(theme.font);
    let css = `
:host {
  --rmx-bg: ${p.bg};
  --rmx-bg-alpha: ${p.bgAlpha};
  --rmx-surface: ${p.surface};
  --rmx-border: ${p.border};
  --rmx-text: ${p.text};
  --rmx-accent: ${p.accent};
}
[data-rmx-surface="base"] { background-color: ${p.bg} !important; border-color: ${p.border} !important; color: ${p.text} !important; }
[data-rmx-surface="elevated"] { background-color: ${p.surface} !important; border-color: ${p.border} !important; color: ${p.text} !important; }
[data-rmx-surface="translucent"] { background-color: ${p.bgAlpha} !important; border-color: ${p.border} !important; color: ${p.text} !important; }
[data-rmx-clear-grad="1"] { background-image: none !important; }
a:not([role="button"]):not([data-rmx-vivid="1"]) { color: ${p.accent} !important; }
`;
    if (fontDef && fontDef.stack) {
      css += `p, h1, h2, h3, h4, a, li, div, button, input { font-family: ${fontDef.stack} !important; }\n`;
    }
    return css;
  }

  const SKIP_TAGS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'META', 'LINK', 'HEAD', 'TITLE',
    'IMG', 'AUDIO', 'CANVAS', 'PICTURE', 'SOURCE', 'TRACK',
    'IFRAME', 'EMBED', 'OBJECT',
    'PATH', 'CIRCLE', 'RECT', 'LINE', 'POLYGON', 'POLYLINE', 'ELLIPSE', 'G', 'DEFS', 'USE',
    'YT-ICON', 'YT-ICON-SHAPE'
  ]);

  function hasDirectText(el) {
    for (let i = 0; i < el.childNodes.length; i++) {
      const node = el.childNodes[i];
      if (node.nodeType === Node.TEXT_NODE && node.nodeValue && node.nodeValue.trim().length > 0) {
        return true;
      }
    }
    return false;
  }

  function updateShadowRootStyle(shadowRoot) {
    if (!currentTheme || !currentTheme.enabled) return;
    let st = shadowRoot.getElementById(SHADOW_STYLE_ID);
    if (!st) {
      st = document.createElement('style');
      st.id = SHADOW_STYLE_ID;
      shadowRoot.appendChild(st);
      styledShadows.add(shadowRoot);
    }
    st.textContent = buildShadowStylesheet(currentTheme);
  }

  function classifyElement(el) {
    if (!el || el.nodeType !== 1 || SKIP_TAGS.has(el.tagName)) return;
    if (el.id === EYEDROPPER_ROOT_ID || el.id === TOAST_ID) return;

    if (el.tagName === 'VIDEO') {
      shieldVideoElement(el);
      return;
    }

    if (isInsideMediaZone(el)) return;

    if (IS_YOUTUBE || IS_TWITTER) {
      if (currentTheme && Number(currentTheme.fontScale) !== 100 && !el.dataset.rmxText && hasDirectText(el)) {
        const fs = parseFloat(window.getComputedStyle(el).fontSize);
        if (fs && fs >= 8 && fs <= 96) {
          el.style.setProperty('--rmx-base-fs', `${fs}px`);
          el.dataset.rmxText = '1';
        }
      }
      return;
    }

    if (el.shadowRoot) {
      updateShadowRootStyle(el.shadowRoot);
      for (const child of el.shadowRoot.children) {
        if (child.nodeType === 1 && child.id !== SHADOW_STYLE_ID) {
          enqueueSubtree(child);
        }
      }
    }

    if (el.tagName === 'svg' || el.tagName === 'SVG') {
      if (el.dataset.rmxSvgDone === '1') return;
      el.dataset.rmxSvgDone = '1';
      if (el.closest('[data-rmx-vivid="1"]')) return;
      if (el.querySelector('[fill]:not([fill="none"]):not([fill="currentColor"])')) return;

      const cs = window.getComputedStyle(el);
      const colorRgba = parseRgba(cs.color);
      if (colorRgba && colorRgba.a > 0.5 && rgbToHsl(colorRgba.r, colorRgba.g, colorRgba.b).s <= 20) {
        el.dataset.rmxMonoSvg = '1';
      }
      return;
    }

    const hasSurfaceClass = Boolean(el.dataset.rmxSurface || el.dataset.rmxVivid);
    const needsFontMeasure = currentTheme && Number(currentTheme.fontScale) !== 100 && !el.dataset.rmxText;

    if (hasSurfaceClass && !needsFontMeasure) return;

    const cs = window.getComputedStyle(el);

    if (!hasSurfaceClass) {
      if (el.querySelector('video')) {
        const v = el.querySelector('video');
        if (v) shieldVideoElement(v);
        if (el.dataset.rmxMediaZone === '1') return;
      }

      const bg = parseRgba(cs.backgroundColor);
      const bgImg = cs.backgroundImage;
      const isStickyOrFixed = cs.position === 'sticky' || cs.position === 'fixed';

      if (bg && bg.a > 0.05) {
        const { s, l } = rgbToHsl(bg.r, bg.g, bg.b);
        const isNeutralOrSlate = s <= 30 || l <= 18 || l >= 86;

        if (isNeutralOrSlate) {
          if (bg.a < 0.88 || (isStickyOrFixed && bg.a < 0.96)) {
            el.dataset.rmxSurface = 'translucent';
          } else {
            const role = el.getAttribute('role') || '';
            const isElevatedRole =
              el.tagName === 'BUTTON' ||
              role === 'button' ||
              role === 'dialog' ||
              role === 'menu' ||
              role === 'listbox';

            if (!isElevatedRole && (l >= 96 || l <= 5)) {
              el.dataset.rmxSurface = 'base';
            } else {
              el.dataset.rmxSurface = 'elevated';
            }
          }
        } else {
          el.dataset.rmxVivid = '1';
        }
      }

      if (!el.dataset.rmxVivid && isNeutralGradient(bgImg)) {
        el.dataset.rmxClearGrad = '1';
        if (!el.dataset.rmxSurface) {
          el.dataset.rmxSurface = isStickyOrFixed ? 'translucent' : 'base';
        }
      }

      if (!el.dataset.rmxPreserveColor) {
        const fg = parseRgba(cs.color);
        if (fg && fg.a > 0.5) {
          const fgHsl = rgbToHsl(fg.r, fg.g, fg.b);
          if (el.closest('[data-rmx-vivid="1"]')) {
            el.dataset.rmxPreserveColor = '1';
          } else if (el.tagName === 'SPAN' && fgHsl.s > 45 && fgHsl.l > 25 && fgHsl.l < 78) {
            el.dataset.rmxPreserveColor = '1';
          }
        }
      }
    }

    if (needsFontMeasure && hasDirectText(el)) {
      const fs = parseFloat(cs.fontSize);
      if (fs && fs >= 8 && fs <= 96) {
        el.style.setProperty('--rmx-base-fs', `${fs}px`);
        el.dataset.rmxText = '1';
      }
    }
  }

  function enqueueSubtree(root) {
    if (!currentTheme || !currentTheme.enabled || !root || root.nodeType !== 1) return;
    if (root.id === EYEDROPPER_ROOT_ID || root.id === TOAST_ID) return;
    if (root.tagName === 'VIDEO') {
      shieldVideoElement(root);
      return;
    }
    if (isInsideMediaZone(root)) return;

    if ((IS_YOUTUBE || IS_TWITTER) && Number(currentTheme.fontScale) === 100) {
      const vids = root.querySelectorAll('video');
      for (const v of vids) shieldVideoElement(v);
      return;
    }

    pendingQueue.add(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    let node = walker.nextNode();
    while (node) {
      pendingQueue.add(node);
      node = walker.nextNode();
    }
    scheduleQueueFlush();
  }

  function scheduleQueueFlush() {
    if (rafQueueId !== null) return;
    rafQueueId = window.requestAnimationFrame(flushQueue);
  }

  function flushQueue() {
    rafQueueId = null;
    if (!currentTheme || !currentTheme.enabled) {
      pendingQueue.clear();
      return;
    }

    const startTime = performance.now();
    const TIME_BUDGET_MS = 10;

    for (const el of pendingQueue) {
      pendingQueue.delete(el);
      if (el.isConnected) {
        classifyElement(el);
      }
      if (performance.now() - startTime >= TIME_BUDGET_MS) {
        break;
      }
    }

    if (pendingQueue.size > 0) {
      scheduleQueueFlush();
    }
  }

  function fullPageRescan() {
    if (!currentTheme || !currentTheme.enabled || !document.body) return;
    const styleEl = document.getElementById(STYLE_ID);
    const parent = document.head || document.documentElement;
    if (styleEl && parent && parent.lastElementChild !== styleEl) {
      parent.appendChild(styleEl);
    }
    const videos = document.querySelectorAll('video');
    for (const v of videos) shieldVideoElement(v);
    enqueueSubtree(document.body);
  }

  function handleResizeOrFullscreen() {
    if (!currentTheme || !currentTheme.enabled) return;
    if (document.fullscreenElement && (document.fullscreenElement.tagName === 'VIDEO' || document.fullscreenElement.querySelector('video'))) {
      return;
    }
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resizeTimer = null;
      fullPageRescan();
    }, 180);
  }

  function startObserver() {
    if (observer || !document.documentElement) return;
    const mutatedNodes = new Set();

    observer = new MutationObserver((mutations) => {
      if (!currentTheme || !currentTheme.enabled) return;
      for (const m of mutations) {
        if (m.type === 'childList') {
          for (const node of m.addedNodes) {
            if (node.nodeType !== 1 || node.id === STYLE_ID || node.id === FONT_LINK_ID || node.id === EYEDROPPER_ROOT_ID || node.id === TOAST_ID) continue;
            if (node.tagName === 'VIDEO') {
              shieldVideoElement(node);
              continue;
            }
            if (!isInsideMediaZone(node)) {
              mutatedNodes.add(node);
            }
          }
        }
      }
      if (mutatedNodes.size > 0 && !scanTimer) {
        scanTimer = window.setTimeout(() => {
          scanTimer = null;
          const batch = Array.from(mutatedNodes);
          mutatedNodes.clear();
          for (const el of batch) {
            if (el.isConnected) enqueueSubtree(el);
          }
        }, 80);
      }
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });

    window.addEventListener('resize', handleResizeOrFullscreen, { passive: true });
    document.addEventListener('fullscreenchange', handleResizeOrFullscreen);
    window.addEventListener('load', fullPageRescan, { once: true });
  }

  function stopObserver() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (scanTimer) {
      clearTimeout(scanTimer);
      scanTimer = null;
    }
    if (resizeTimer) {
      clearTimeout(resizeTimer);
      resizeTimer = null;
    }
    if (rafQueueId !== null) {
      cancelAnimationFrame(rafQueueId);
      rafQueueId = null;
    }
    pendingQueue.clear();
    window.removeEventListener('resize', handleResizeOrFullscreen);
    document.removeEventListener('fullscreenchange', handleResizeOrFullscreen);
  }

  function removeTheme() {
    currentTheme = null;
    stopObserver();

    const styleEl = document.getElementById(STYLE_ID);
    if (styleEl) styleEl.remove();

    const fontLink = document.getElementById(FONT_LINK_ID);
    if (fontLink) fontLink.remove();

    for (const sr of styledShadows) {
      const st = sr.getElementById(SHADOW_STYLE_ID);
      if (st) st.remove();
    }
    styledShadows.clear();

    const html = document.documentElement;
    if (html) {
      html.classList.remove('rmx-theme-active', 'rmx-font-active', 'rmx-scale-active');
    }
  }

  function setCustomFontsList(list) {
    const map = {};
    if (Array.isArray(list)) {
      for (const f of list) {
        if (f && f.id && f.name) {
          const safeName = sanitizeFontName(f.name);
          map[f.id] = {
            name: safeName,
            family: safeName,
            stack: f.stack || `'${safeName}', -apple-system, BlinkMacSystemFont, sans-serif`,
            google: f.google || null,
            source: f.source || 'google',
            dataBase64: f.dataBase64 || null,
            isMono: Boolean(f.isMono)
          };
        }
      }
    }
    customFontsMap = map;
  }

  function setCustomPalettesList(list) {
    const map = {};
    if (Array.isArray(list)) {
      for (const p of list) {
        if (p && p.id && p.bg && p.surface && p.text && p.accent) {
          map[p.id] = p;
        }
      }
    }
    customPalettesMap = map;
  }

  function applyTheme(theme, customFonts, customPalettes) {
    if (Array.isArray(customFonts)) setCustomFontsList(customFonts);
    if (Array.isArray(customPalettes)) setCustomPalettesList(customPalettes);

    if (!theme || !theme.enabled) {
      removeTheme();
      return;
    }

    currentTheme = { ...theme };
    const html = document.documentElement;
    if (!html) return;

    const parent = document.head || html;
    let styleEl = document.getElementById(STYLE_ID);
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = STYLE_ID;
      parent.appendChild(styleEl);
    } else if (parent.lastElementChild !== styleEl) {
      parent.appendChild(styleEl);
    }
    styleEl.textContent = buildStylesheet(currentTheme);

    for (const sr of styledShadows) {
      updateShadowRootStyle(sr);
    }

    html.classList.add('rmx-theme-active');
    html.classList.toggle('rmx-font-active', Boolean(currentTheme.font && currentTheme.font !== 'default'));
    html.classList.toggle('rmx-scale-active', Number(currentTheme.fontScale) !== 100);

    loadWebFont(currentTheme.font);

    if (document.body) {
      fullPageRescan();
      startObserver();
      window.setTimeout(fullPageRescan, 600);
    } else {
      document.addEventListener('DOMContentLoaded', () => {
        if (currentTheme && currentTheme.enabled) {
          fullPageRescan();
          startObserver();
          window.setTimeout(fullPageRescan, 600);
        }
      }, { once: true });
    }
  }

  async function initFromStorage() {
    try {
      const data = await chrome.storage.local.get(['sites', 'globalTheme', 'customFonts', 'customPalettes']);
      setCustomFontsList(data.customFonts || []);
      setCustomPalettesList(data.customPalettes || []);
      const sites = data.sites || {};
      const siteTheme = sites[HOST];
      if (siteTheme) {
        applyTheme(siteTheme);
      } else if (data.globalTheme && data.globalTheme.enabled) {
        applyTheme(data.globalTheme);
      }
    } catch {
      // Storage unavailable
    }
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (!msg || !msg.type) return;
    if (msg.type === 'RMX_APPLY_THEME') {
      applyTheme(msg.theme, msg.customFonts, msg.customPalettes);
      sendResponse({ ok: true });
    } else if (msg.type === 'RMX_START_EYEDROPPER_OVERLAY' && msg.dataUrl) {
      launchEyedropperOverlay(msg);
      sendResponse({ ok: true });
    } else if (msg.type === 'RMX_PING') {
      sendResponse({ ok: true, host: HOST });
    }
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    if (changes.sites || changes.globalTheme || changes.customFonts || changes.customPalettes) {
      initFromStorage();
    }
  });

  initFromStorage();
})();
