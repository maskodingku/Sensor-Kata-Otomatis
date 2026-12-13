function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function maskToken(token, style) {
  const chars = Array.from(token);
  const len = chars.length;
  if (len === 0) return token;

  if (style === 'first_last') {
    if (len <= 2) {
      return '*'.repeat(len);
    }
    return chars[0] + '*'.repeat(len - 2) + chars[len - 1];
  }

  if (style === 'first_mid_last') {
    if (len <= 2) {
      return '*'.repeat(len);
    }
    if (len <= 4) {
      return chars[0] + '*'.repeat(len - 2) + chars[len - 1];
    }
    const midIndex = Math.floor((len - 1) / 2);
    return chars
      .map((ch, idx) => (idx === 0 || idx === midIndex || idx === len - 1 ? ch : '*'))
      .join('');
  }

  // Default: 'full' (*******)
  return '*'.repeat(len);
}

function formatCensoredText(matchedText, style) {
  return matchedText.replace(/\S+/g, (token) => maskToken(token, style));
}

function colorWithTransparency(color, transparencyPercent) {
  const clamped = Math.max(0, Math.min(100, Number(transparencyPercent) || 0));
  const alpha = Math.max(0, Math.min(1, 1 - clamped / 100));
  const trimmed = (color || '').trim();
  const hexMatch = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(trimmed);

  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3) {
      hex = hex.split('').map((c) => c + c).join('');
    }
    const num = parseInt(hex, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${Number(alpha.toFixed(2))})`;
  }

  const opacityPercent = Math.round(alpha * 100);
  return `color-mix(in srgb, ${trimmed} ${opacityPercent}%, transparent)`;
}

const originalTextMap = new WeakMap();

const SETTING_KEYS = [
  'blockedWords',
  'enabledPresetFiles',
  'customSensorLists',
  'remotePresetCatalog',
  'remotePresetWords',
  'censorStyle',
  'censorBold',
  'censorItalic',
  'censorFontSizeEnabled',
  'censorFontSize',
  'censorColor',
  'censorBgEnabled',
  'censorBgColor',
  'censorBgTransparency',
  'censorBgPadding',
  'censorRevealMode'
];

const presetWordsCache = new Map();
let defaultPresetFilesPromise = null;

function parsePresetWordList(rawText) {
  return (rawText || '')
    .split(/[\r\n,]+/)
    .map((word) => word.trim())
    .filter((word) => word.length > 0);
}

function mergeUniqueWords(wordLists) {
  const seen = new Set();
  const merged = [];
  for (const list of wordLists) {
    if (!Array.isArray(list)) continue;
    for (const word of list) {
      const trimmed = (word || '').trim();
      if (!trimmed) continue;
      const key = trimmed.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        merged.push(trimmed);
      }
    }
  }
  return merged;
}

async function getDefaultPresetFiles(result) {
  if (result && Array.isArray(result.remotePresetCatalog) && result.remotePresetCatalog.length > 0) {
    return result.remotePresetCatalog
      .filter((item) => item && item.file && item.defaultEnabled)
      .map((item) => item.file);
  }
  if (typeof fetch !== 'function' || typeof chrome === 'undefined' || !chrome.runtime || !chrome.runtime.getURL) {
    return [];
  }
  if (!defaultPresetFilesPromise) {
    defaultPresetFilesPromise = (async () => {
      try {
        const res = await fetch(chrome.runtime.getURL('teks-sensor/presets.json'));
        if (!res.ok) return [];
        const list = await res.json();
        if (!Array.isArray(list)) return [];
        return list
          .filter((item) => item && item.file && item.defaultEnabled)
          .map((item) => item.file);
      } catch (err) {
        return [];
      }
    })();
  }
  return defaultPresetFilesPromise;
}

async function fetchPresetWords(filePath, remotePresetWords) {
  if (remotePresetWords && Array.isArray(remotePresetWords[filePath])) {
    return remotePresetWords[filePath];
  }
  if (presetWordsCache.has(filePath)) {
    return presetWordsCache.get(filePath);
  }
  if (typeof fetch !== 'function' || typeof chrome === 'undefined' || !chrome.runtime || !chrome.runtime.getURL) {
    return [];
  }
  try {
    const res = await fetch(chrome.runtime.getURL(filePath));
    if (!res.ok) return [];
    const text = await res.text();
    const parsed = parsePresetWordList(text);
    presetWordsCache.set(filePath, parsed);
    return parsed;
  } catch (err) {
    return [];
  }
}

async function resolveCombinedWords(result) {
  const customWords = Array.isArray(result.blockedWords) ? result.blockedWords : [];
  const customGroupLists = Array.isArray(result.customSensorLists)
    ? result.customSensorLists
        .filter((item) => item && item.enabled && Array.isArray(item.words))
        .map((item) => item.words)
    : [];
  const presetFiles = Array.isArray(result.enabledPresetFiles)
    ? result.enabledPresetFiles
    : await getDefaultPresetFiles(result);

  if (presetFiles.length === 0) {
    return mergeUniqueWords([customWords, ...customGroupLists]);
  }

  const presetLists = await Promise.all(
    presetFiles.map((filePath) => fetchPresetWords(filePath, result.remotePresetWords))
  );
  return mergeUniqueWords([...presetLists, customWords, ...customGroupLists]);
}

const IGNORED_TAGS = ['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'NOSCRIPT', 'TITLE', 'OPTION', 'SELECT'];

function clampNumber(value, min, max, fallback) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(min, Math.min(max, Math.round(parsed)));
}

function createCensoredSpan(maskedText, originalText, options) {
  const span = document.createElement('span');
  span.setAttribute('data-sensor-kata', 'true');
  originalTextMap.set(span, originalText);

  if (options.bold) {
    span.style.fontWeight = 'bold';
  }
  if (options.italic) {
    span.style.fontStyle = 'italic';
  }
  if (options.fontSizeEnabled && options.fontSize) {
    span.style.fontSize = `${options.fontSize}px`;
  }
  if (options.color && options.color !== 'default') {
    span.style.color = options.color;
  }
  if (options.bgEnabled && options.bgColor) {
    span.style.backgroundColor = colorWithTransparency(options.bgColor, options.bgTransparency);
    span.style.padding = `${options.bgPadding}px`;
    span.style.borderRadius = '3px';
  }

  span.textContent = maskedText;

  const allowHover = options.revealMode === 'hover' || options.revealMode === 'both';
  const allowClick = options.revealMode === 'click' || options.revealMode === 'both';

  if (allowHover || allowClick) {
    let isPinned = false;
    span.style.cursor = allowClick ? 'pointer' : 'help';

    if (allowHover) {
      span.addEventListener('mouseenter', () => {
        span.textContent = originalText;
      });
      span.addEventListener('mouseleave', () => {
        if (!isPinned) {
          span.textContent = maskedText;
        }
      });
    }

    if (allowClick) {
      span.addEventListener('click', () => {
        isPinned = !isPinned;
        span.textContent = isPinned ? originalText : maskedText;
      });
    }
  }

  return span;
}

function canWrapWithSpan(textNode) {
  const parent = textNode.parentNode;
  if (!parent || parent.nodeType !== Node.ELEMENT_NODE) return false;
  return parent.namespaceURI === 'http://www.w3.org/1999/xhtml';
}

function applyCensorToTextNode(textNode, regex, options) {
  const original = textNode.nodeValue;
  if (!original) return;

  if (!canWrapWithSpan(textNode)) {
    const updated = original.replace(regex, (match) => formatCensoredText(match, options.style));
    if (updated !== original) {
      textNode.nodeValue = updated;
    }
    return;
  }

  regex.lastIndex = 0;
  let match = regex.exec(original);
  if (!match) return;

  const fragment = document.createDocumentFragment();
  let lastIndex = 0;

  while (match !== null) {
    if (match[0].length === 0) {
      regex.lastIndex++;
      match = regex.exec(original);
      continue;
    }

    if (match.index > lastIndex) {
      fragment.appendChild(document.createTextNode(original.slice(lastIndex, match.index)));
    }

    const maskedText = formatCensoredText(match[0], options.style);
    fragment.appendChild(createCensoredSpan(maskedText, match[0], options));
    lastIndex = match.index + match[0].length;
    match = regex.exec(original);
  }

  if (lastIndex < original.length) {
    fragment.appendChild(document.createTextNode(original.slice(lastIndex)));
  }

  if (textNode.parentNode) {
    textNode.parentNode.replaceChild(fragment, textNode);
  }
}

function shouldIgnoreTextNode(node) {
  const parent = node.parentNode;
  if (!parent) return true;
  if (IGNORED_TAGS.includes(parent.nodeName)) return true;
  if (parent.nodeType === Node.ELEMENT_NODE) {
    if (parent.isContentEditable || parent.closest('[data-sensor-kata]')) {
      return true;
    }
  }
  return false;
}

function censorTextNodes(rootNode, regex, options) {
  // Menggunakan TreeWalker agar hanya memodifikasi teks murni (tidak merusak tag HTML/atribut)
  const walker = document.createTreeWalker(
    rootNode,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: function(node) {
        if (shouldIgnoreTextNode(node)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );

  // Kumpulkan node terlebih dahulu sebelum memodifikasi DOM agar TreeWalker tidak kehilangan posisi
  const nodesToProcess = [];
  let currentNode;
  while ((currentNode = walker.nextNode())) {
    nodesToProcess.push(currentNode);
  }

  for (const textNode of nodesToProcess) {
    applyCensorToTextNode(textNode, regex, options);
  }
}

function restoreAllCensoredNodes() {
  if (!document.body) return;
  const censoredSpans = document.querySelectorAll('span[data-sensor-kata="true"]');
  const parentsToNormalize = new Set();

  for (const span of censoredSpans) {
    const original = originalTextMap.get(span);
    const parent = span.parentNode;
    if (typeof original === 'string' && parent) {
      parent.replaceChild(document.createTextNode(original), span);
      parentsToNormalize.add(parent);
    }
  }

  for (const parent of parentsToNormalize) {
    parent.normalize();
  }
}

let activeObserver = null;
let applyGeneration = 0;

async function applySettings(result) {
  if (!document.body) return;

  const generation = ++applyGeneration;
  const words = await resolveCombinedWords(result);
  if (generation !== applyGeneration || !document.body) return;

  if (activeObserver) {
    activeObserver.disconnect();
    activeObserver = null;
  }

  // Kembalikan teks asli terlebih dahulu agar perubahan daftar kata atau gaya langsung diterapkan ulang
  restoreAllCensoredNodes();

  if (!words || words.length === 0) return;

  const options = {
    style: result.censorStyle || 'full',
    bold: Boolean(result.censorBold),
    italic: Boolean(result.censorItalic),
    fontSizeEnabled: Boolean(result.censorFontSizeEnabled),
    fontSize: clampNumber(result.censorFontSize, 8, 100, 14),
    color: result.censorColor || 'default',
    bgEnabled: Boolean(result.censorBgEnabled),
    bgColor: result.censorBgColor || '#fff59d',
    bgTransparency: clampNumber(result.censorBgTransparency, 0, 100, 0),
    bgPadding: clampNumber(result.censorBgPadding, 0, 50, 2),
    revealMode: result.censorRevealMode || 'none'
  };

  // Urutkan dari kata terpanjang agar frasa diproses lebih dulu dibanding potongan kata
  const sortedWords = [...words].sort((a, b) => b.length - a.length);
  const escapedWords = sortedWords.map(escapeRegExp);

  // \b memastikan hanya kata utuh yang disensor (misal "asu" tidak menyensor "kasur")
  // Flag 'gi' = Global (semua kecocokan) & Case-Insensitive (huruf besar/kecil sama saja)
  const regex = new RegExp(`\\b(${escapedWords.join('|')})\\b`, 'gi');

  // 1. Jalankan saat halaman selesai dimuat atau saat setting berubah
  censorTextNodes(document.body, regex, options);

  // 2. Pantau perubahan halaman dinamis (misal saat scroll feed media sosial)
  activeObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const addedNode of mutation.addedNodes) {
        if (addedNode.nodeType === Node.ELEMENT_NODE) {
          if (addedNode.hasAttribute('data-sensor-kata') || addedNode.closest('[data-sensor-kata]')) {
            continue;
          }
          censorTextNodes(addedNode, regex, options);
        } else if (addedNode.nodeType === Node.TEXT_NODE) {
          if (!shouldIgnoreTextNode(addedNode)) {
            applyCensorToTextNode(addedNode, regex, options);
          }
        }
      }
    }
  });

  activeObserver.observe(document.body, {
    childList: true,
    subtree: true
  });
}

function loadAndApplySettings() {
  chrome.storage.local.get(SETTING_KEYS, applySettings);
}

// Jalankan saat halaman pertama kali dimuat
loadAndApplySettings();

// Terapkan ulang secara langsung setiap kali pengaturan di storage berubah
if (chrome.storage && chrome.storage.onChanged) {
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local') return;
    const hasRelevantChange = Object.keys(changes).some((key) => SETTING_KEYS.includes(key));
    if (hasRelevantChange) {
      loadAndApplySettings();
    }
  });
}
