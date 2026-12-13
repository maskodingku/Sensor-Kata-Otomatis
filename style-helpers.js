(function (global) {
  const DEFAULT_TEXT_COLOR = '#d93025';
  const DEFAULT_BG_COLOR = '#fff59d';
  const DEFAULT_FONT_SIZE = 14;
  const DEFAULT_BG_PADDING = 2;

  const PREVIEW_TEXT = {
    first_last: 'x*****x',
    full: '*******',
    first_mid_last: 'x***x***x'
  };

  const PREVIEW_ORIGINAL = {
    first_last: 'spoiler',
    full: 'spoiler',
    first_mid_last: 'abcdefghi'
  };

  const STYLE_STORAGE_KEYS = [
    'censorBold',
    'censorItalic',
    'censorFontSizeEnabled',
    'censorFontSize',
    'censorColor',
    'censorTextColorValue',
    'censorBgEnabled',
    'censorBgColor',
    'censorBgTransparency',
    'censorBgPadding'
  ];

  function clampNumber(value, min, max, fallback) {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.max(min, Math.min(max, Math.round(parsed)));
  }

  function toHexColor(colorStr) {
    const trimmed = (colorStr || '').trim();
    if (!trimmed) return null;
    if (/^#[0-9a-f]{6}$/i.test(trimmed)) return trimmed.toLowerCase();
    if (/^#[0-9a-f]{3}$/i.test(trimmed)) {
      return '#' + trimmed.slice(1).split('').map((c) => c + c).join('').toLowerCase();
    }

    if (typeof document === 'undefined' || !document.createElement) return null;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#010203';
    ctx.fillStyle = trimmed;
    const firstPass = ctx.fillStyle;

    ctx.fillStyle = '#040506';
    ctx.fillStyle = trimmed;
    const secondPass = ctx.fillStyle;

    if (firstPass === '#010203' && secondPass === '#040506') {
      return null;
    }
    return /^#[0-9a-f]{6}$/i.test(firstPass) ? firstPass : null;
  }

  function isValidCssColor(colorStr) {
    const trimmed = (colorStr || '').trim();
    if (!trimmed) return false;
    if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function') {
      return CSS.supports('color', trimmed);
    }
    return toHexColor(trimmed) !== null;
  }

  function colorWithTransparency(color, transparencyPercent) {
    const clamped = clampNumber(transparencyPercent, 0, 100, 0);
    const alpha = Math.max(0, Math.min(1, 1 - clamped / 100));
    const hex = toHexColor(color);
    if (hex) {
      const num = parseInt(hex.slice(1), 16);
      const r = (num >> 16) & 255;
      const g = (num >> 8) & 255;
      const b = num & 255;
      return `rgba(${r}, ${g}, ${b}, ${Number(alpha.toFixed(2))})`;
    }
    const opacityPercent = Math.round(alpha * 100);
    return `color-mix(in srgb, ${color} ${opacityPercent}%, transparent)`;
  }

  function applyPreviewStyles(previewEl, state, options = {}) {
    const censorStyle = options.censorStyle || 'full';
    const revealMode = options.revealMode || 'none';
    const pinned = Boolean(options.pinned);

    const masked = PREVIEW_TEXT[censorStyle] || '*******';
    const original = PREVIEW_ORIGINAL[censorStyle] || 'spoiler';

    previewEl.textContent = pinned ? original : masked;
    previewEl.style.cursor =
      revealMode === 'click' || revealMode === 'both'
        ? 'pointer'
        : (revealMode === 'hover' ? 'help' : 'default');
    previewEl.style.fontWeight = state.censorBold ? 'bold' : 'normal';
    previewEl.style.fontStyle = state.censorItalic ? 'italic' : 'normal';

    if (state.censorFontSizeEnabled) {
      const size = clampNumber(state.censorFontSize, 8, 100, DEFAULT_FONT_SIZE);
      previewEl.style.fontSize = `${size}px`;
    } else {
      previewEl.style.fontSize = '13px';
    }

    if (state.censorColor && state.censorColor !== 'default') {
      previewEl.style.color = state.censorColor;
    } else {
      previewEl.style.color = '#333';
    }

    if (state.censorBgEnabled) {
      const bgColor = state.censorBgColor || DEFAULT_BG_COLOR;
      const transparency = clampNumber(state.censorBgTransparency, 0, 100, 0);
      const padding = clampNumber(state.censorBgPadding, 0, 50, DEFAULT_BG_PADDING);
      previewEl.style.backgroundColor = colorWithTransparency(bgColor, transparency);
      previewEl.style.padding = `${padding}px`;
    } else {
      previewEl.style.backgroundColor = 'transparent';
      previewEl.style.padding = '0';
    }
  }

  function summarizeStyleSettings(state) {
    const flags = [];
    if (state.censorBold) flags.push('Bold');
    if (state.censorItalic) flags.push('Italic');
    if (state.censorFontSizeEnabled) {
      flags.push(`${clampNumber(state.censorFontSize, 8, 100, DEFAULT_FONT_SIZE)}px`);
    }

    const details = [];
    if (state.censorColor && state.censorColor !== 'default') {
      details.push(`Teks: ${state.censorColor}`);
    }
    if (state.censorBgEnabled) {
      const bgColor = state.censorBgColor || DEFAULT_BG_COLOR;
      const transparency = clampNumber(state.censorBgTransparency, 0, 100, 0);
      const padding = clampNumber(state.censorBgPadding, 0, 50, DEFAULT_BG_PADDING);
      details.push(`Bg: ${bgColor} (${transparency}%, ${padding}px)`);
    }

    if (flags.length === 0 && details.length === 0) {
      return {
        title: 'Default (mengikuti halaman)',
        meta: 'Atur bold, italic, ukuran & warna'
      };
    }

    return {
      title: flags.length > 0 ? flags.join(', ') : 'Warna kustom aktif',
      meta: details.length > 0 ? details.join(' • ') : 'Warna mengikuti teks halaman'
    };
  }

  global.SensorStyleHelpers = {
    DEFAULT_TEXT_COLOR,
    DEFAULT_BG_COLOR,
    DEFAULT_FONT_SIZE,
    DEFAULT_BG_PADDING,
    PREVIEW_TEXT,
    PREVIEW_ORIGINAL,
    STYLE_STORAGE_KEYS,
    clampNumber,
    toHexColor,
    isValidCssColor,
    colorWithTransparency,
    applyPreviewStyles,
    summarizeStyleSettings
  };
})(typeof window !== 'undefined' ? window : globalThis);
