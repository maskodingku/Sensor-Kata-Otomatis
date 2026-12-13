document.addEventListener('DOMContentLoaded', () => {
  const wordListTextarea = document.getElementById('wordList');
  const importBtn = document.getElementById('importBtn');
  const exportBtn = document.getElementById('exportBtn');
  const importFileInput = document.getElementById('importFileInput');
  const presetSummaryText = document.getElementById('presetSummaryText');
  const presetSummaryMeta = document.getElementById('presetSummaryMeta');
  const presetSettingBtn = document.getElementById('presetSettingBtn');
  const censorStyleSelect = document.getElementById('censorStyle');
  const censorBoldCheckbox = document.getElementById('censorBold');
  const censorItalicCheckbox = document.getElementById('censorItalic');

  const fontSizeEnabledCheckbox = document.getElementById('fontSizeEnabled');
  const fontSizeInput = document.getElementById('fontSizeInput');

  const textColorEnabledCheckbox = document.getElementById('textColorEnabled');
  const textColorPicker = document.getElementById('textColorPicker');
  const textColorInput = document.getElementById('textColorInput');

  const bgColorEnabledCheckbox = document.getElementById('bgColorEnabled');
  const bgColorPicker = document.getElementById('bgColorPicker');
  const bgColorInput = document.getElementById('bgColorInput');
  const bgTransparencyRange = document.getElementById('bgTransparency');
  const bgTransparencyValue = document.getElementById('bgTransparencyValue');
  const bgPaddingInput = document.getElementById('bgPadding');
  const revealModeSelect = document.getElementById('revealMode');

  const stylePreview = document.getElementById('stylePreview');
  const saveBtn = document.getElementById('saveBtn');
  const statusDiv = document.getElementById('status');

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

  let statusTimer = null;
  let autoSaveTimer = null;
  let previewPinned = false;
  let isSelfSaving = false;

  function parseWordList(rawText) {
    return (rawText || '')
      .split(/[\r\n,]+/)
      .map((word) => word.trim())
      .filter((word) => word.length > 0);
  }

  function mergeUniqueWords(existingWords, incomingWords) {
    const seen = new Set();
    const result = [];
    for (const word of [...existingWords, ...incomingWords]) {
      const key = word.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        result.push(word);
      }
    }
    return result;
  }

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
    const clamped = Math.max(0, Math.min(100, Number(transparencyPercent) || 0));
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

  function getValidatedColor(inputEl, fallbackHex) {
    const raw = inputEl.value.trim();
    return isValidCssColor(raw) ? raw : fallbackHex;
  }

  function updatePreview() {
    const style = censorStyleSelect.value;
    const revealMode = revealModeSelect.value;
    const masked = PREVIEW_TEXT[style] || '*******';
    const original = PREVIEW_ORIGINAL[style] || 'spoiler';

    if (revealMode === 'none') {
      previewPinned = false;
    }

    stylePreview.textContent = previewPinned ? original : masked;
    stylePreview.style.cursor =
      revealMode === 'click' || revealMode === 'both'
        ? 'pointer'
        : (revealMode === 'hover' ? 'help' : 'default');
    stylePreview.style.fontWeight = censorBoldCheckbox.checked ? 'bold' : 'normal';
    stylePreview.style.fontStyle = censorItalicCheckbox.checked ? 'italic' : 'normal';

    if (fontSizeEnabledCheckbox.checked) {
      const size = clampNumber(fontSizeInput.value, 8, 100, DEFAULT_FONT_SIZE);
      stylePreview.style.fontSize = `${size}px`;
    } else {
      stylePreview.style.fontSize = '13px';
    }

    if (textColorEnabledCheckbox.checked) {
      stylePreview.style.color = getValidatedColor(textColorInput, textColorPicker.value);
    } else {
      stylePreview.style.color = '#333';
    }

    const transparency = clampNumber(bgTransparencyRange.value, 0, 100, 0);
    bgTransparencyValue.textContent = `${transparency}%`;

    if (bgColorEnabledCheckbox.checked) {
      const bgColor = getValidatedColor(bgColorInput, bgColorPicker.value);
      const padding = clampNumber(bgPaddingInput.value, 0, 50, DEFAULT_BG_PADDING);
      stylePreview.style.backgroundColor = colorWithTransparency(bgColor, transparency);
      stylePreview.style.padding = `${padding}px`;
    } else {
      stylePreview.style.backgroundColor = 'transparent';
      stylePreview.style.padding = '0';
    }
  }

  function showStatus(message, isError = false) {
    statusDiv.textContent = message;
    statusDiv.style.color = isError ? '#d93025' : '#188038';
    if (statusTimer) {
      clearTimeout(statusTimer);
    }
    statusTimer = setTimeout(() => {
      statusDiv.textContent = '';
    }, 2500);
  }

  function collectSettings() {
    const words = parseWordList(wordListTextarea.value);

    const textColorValue = getValidatedColor(textColorInput, textColorPicker.value);
    const bgColorValue = getValidatedColor(bgColorInput, bgColorPicker.value);
    const fontSize = clampNumber(fontSizeInput.value, 8, 100, DEFAULT_FONT_SIZE);
    const bgPadding = clampNumber(bgPaddingInput.value, 0, 50, DEFAULT_BG_PADDING);
    return {
      blockedWords: words,
      censorStyle: censorStyleSelect.value || 'full',
      censorBold: censorBoldCheckbox.checked,
      censorItalic: censorItalicCheckbox.checked,
      censorFontSizeEnabled: fontSizeEnabledCheckbox.checked,
      censorFontSize: fontSize,
      censorColor: textColorEnabledCheckbox.checked ? textColorValue : 'default',
      censorTextColorValue: textColorValue,
      censorBgEnabled: bgColorEnabledCheckbox.checked,
      censorBgColor: bgColorValue,
      censorBgTransparency: clampNumber(bgTransparencyRange.value, 0, 100, 0),
      censorBgPadding: bgPadding,
      censorRevealMode: revealModeSelect.value || 'none'
    };
  }

  function saveSettings(message) {
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
      autoSaveTimer = null;
    }
    const settings = collectSettings();
    isSelfSaving = true;
    chrome.storage.local.set(settings, () => {
      isSelfSaving = false;
      showStatus(message);
    });
  }

  function scheduleAutoSave(delay = 150) {
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
    }
    autoSaveTimer = setTimeout(() => {
      saveSettings('Tersimpan otomatis & diterapkan!');
    }, delay);
  }

  function bindColorControls({
    enabledCheckbox,
    pickerEl,
    textInputEl,
    defaultHex
  }) {
    pickerEl.addEventListener('input', () => {
      textInputEl.value = pickerEl.value;
      textInputEl.classList.remove('invalid');
      enabledCheckbox.checked = true;
      updatePreview();
      scheduleAutoSave(80);
    });

    textInputEl.addEventListener('input', () => {
      const val = textInputEl.value.trim();
      if (isValidCssColor(val)) {
        textInputEl.classList.remove('invalid');
        const hex = toHexColor(val);
        if (hex) {
          pickerEl.value = hex;
        }
        enabledCheckbox.checked = true;
        updatePreview();
        scheduleAutoSave(150);
      } else {
        textInputEl.classList.toggle('invalid', val.length > 0);
      }
    });

    textInputEl.addEventListener('blur', () => {
      const val = textInputEl.value.trim();
      if (!val || !isValidCssColor(val)) {
        textInputEl.value = pickerEl.value || defaultHex;
        textInputEl.classList.remove('invalid');
        updatePreview();
      }
    });

    enabledCheckbox.addEventListener('change', () => {
      updatePreview();
      saveSettings('Tersimpan otomatis & diterapkan!');
    });
  }

  async function refreshPresetSummary(dataOverride) {
    const data = dataOverride || await new Promise((resolve) => {
      chrome.storage.local.get(
        ['enabledPresetFiles', 'remotePresetCatalog', 'remotePresetWords', 'remotePresetUpdatedAt'],
        resolve
      );
    });

    if (!window.SensorPresets) return;
    const presets = await window.SensorPresets.buildPresetCatalog(
      data.remotePresetCatalog,
      data.remotePresetWords
    );
    const hasSavedSelection = Array.isArray(data.enabledPresetFiles);
    const enabledSet = new Set(hasSavedSelection ? data.enabledPresetFiles : []);
    const activePresets = presets.filter((p) =>
      hasSavedSelection ? enabledSet.has(p.file) : Boolean(p.defaultEnabled)
    );

    if (activePresets.length === 0) {
      presetSummaryText.textContent = 'Tidak ada yang aktif';
      presetSummaryMeta.textContent = `${presets.length} file tersedia`;
    } else {
      const totalWords = activePresets.reduce((sum, p) => sum + (p.wordCount || 0), 0);
      presetSummaryText.textContent = `${activePresets.length} dari ${presets.length} file aktif`;
      presetSummaryMeta.textContent = activePresets.map((p) => p.label).join(', ') +
        (totalWords > 0 ? ` (${totalWords} kata)` : '');
    }
  }

  // Ambil pengaturan yang sudah tersimpan saat popup dibuka
  chrome.storage.local.get(
    [
      'blockedWords',
      'enabledPresetFiles',
      'remotePresetCatalog',
      'remotePresetWords',
      'remotePresetUpdatedAt',
      'censorStyle',
      'censorBold',
      'censorItalic',
      'censorFontSizeEnabled',
      'censorFontSize',
      'censorColor',
      'censorTextColorValue',
      'censorBgEnabled',
      'censorBgColor',
      'censorBgTransparency',
      'censorBgPadding',
      'censorRevealMode'
    ],
    (result) => {
      if (result.blockedWords && Array.isArray(result.blockedWords)) {
        wordListTextarea.value = result.blockedWords.join('\n');
      }

      censorStyleSelect.value = result.censorStyle || 'full';
      censorBoldCheckbox.checked = Boolean(result.censorBold);
      censorItalicCheckbox.checked = Boolean(result.censorItalic);

      fontSizeEnabledCheckbox.checked = Boolean(result.censorFontSizeEnabled);
      fontSizeInput.value = String(
        clampNumber(result.censorFontSize, 8, 100, DEFAULT_FONT_SIZE)
      );

      const savedTextColor = result.censorColor || 'default';
      const isTextColorActive = savedTextColor !== 'default';
      const displayTextColor = isTextColorActive
        ? savedTextColor
        : (result.censorTextColorValue || DEFAULT_TEXT_COLOR);

      textColorEnabledCheckbox.checked = isTextColorActive;
      textColorInput.value = displayTextColor;
      const textHex = toHexColor(displayTextColor);
      if (textHex) {
        textColorPicker.value = textHex;
      }

      const savedBgColor = result.censorBgColor || DEFAULT_BG_COLOR;
      bgColorEnabledCheckbox.checked = Boolean(result.censorBgEnabled);
      bgColorInput.value = savedBgColor;
      const bgHex = toHexColor(savedBgColor);
      if (bgHex) {
        bgColorPicker.value = bgHex;
      }

      bgTransparencyRange.value = String(
        clampNumber(result.censorBgTransparency, 0, 100, 0)
      );
      bgPaddingInput.value = String(
        clampNumber(result.censorBgPadding, 0, 50, DEFAULT_BG_PADDING)
      );
      revealModeSelect.value = result.censorRevealMode || 'none';

      updatePreview();
      refreshPresetSummary(result);

      if (window.SensorPresets) {
        window.SensorPresets.maybeAutoSyncPresets(result.remotePresetUpdatedAt).then((synced) => {
          if (synced && synced.hasChanged) {
            refreshPresetSummary();
          }
        });
      }
    }
  );

  wordListTextarea.addEventListener('input', () => {
    scheduleAutoSave(200);
  });

  async function importFromTxtFile(file) {
    if (!file) return;
    try {
      const text = await file.text();
      const imported = parseWordList(text);
      if (imported.length === 0) {
        showStatus('File .txt kosong atau tidak valid.', true);
        return;
      }
      const existing = parseWordList(wordListTextarea.value);
      const merged = mergeUniqueWords(existing, imported);
      wordListTextarea.value = merged.join('\n');
      saveSettings(`Berhasil impor ${imported.length} kata!`);
    } catch (err) {
      showStatus('Gagal membaca file .txt.', true);
    }
  }

  presetSettingBtn.addEventListener('click', () => {
    if (typeof chrome !== 'undefined' && chrome.windows && chrome.windows.create && chrome.runtime && chrome.runtime.getURL) {
      chrome.windows.create({
        url: chrome.runtime.getURL('presets.html'),
        type: 'popup',
        width: 420,
        height: 500
      });
    } else if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.getURL) {
      window.open(chrome.runtime.getURL('presets.html'), 'sensorKataPresets', 'width=420,height=500');
    }
  });

  importBtn.addEventListener('click', () => {
    // Buka jendela khusus agar popup ekstensi tidak tertutup otomatis saat file picker OS muncul
    if (typeof chrome !== 'undefined' && chrome.windows && chrome.windows.create && chrome.runtime && chrome.runtime.getURL) {
      chrome.windows.create({
        url: chrome.runtime.getURL('import.html'),
        type: 'popup',
        width: 380,
        height: 375
      });
    } else {
      importFileInput.value = '';
      importFileInput.click();
    }
  });

  importFileInput.addEventListener('change', () => {
    if (importFileInput.files && importFileInput.files[0]) {
      importFromTxtFile(importFileInput.files[0]);
    }
  });

  wordListTextarea.addEventListener('dragover', (e) => {
    e.preventDefault();
    wordListTextarea.classList.add('dragover');
  });

  wordListTextarea.addEventListener('dragleave', () => {
    wordListTextarea.classList.remove('dragover');
  });

  wordListTextarea.addEventListener('drop', (e) => {
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      e.preventDefault();
      wordListTextarea.classList.remove('dragover');
      importFromTxtFile(e.dataTransfer.files[0]);
    }
  });

  exportBtn.addEventListener('click', () => {
    const words = parseWordList(wordListTextarea.value);
    if (words.length === 0) {
      showStatus('Daftar kata masih kosong untuk diekspor.', true);
      return;
    }

    const blob = new Blob([words.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `daftar-kata-sensor-${new Date().getTime()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    showStatus(`Berhasil ekspor ${words.length} kata ke .txt!`);
  });

  if (chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== 'local') return;
      if (!isSelfSaving && changes.blockedWords && Array.isArray(changes.blockedWords.newValue)) {
        wordListTextarea.value = changes.blockedWords.newValue.join('\n');
      }
      if (changes.enabledPresetFiles || changes.remotePresetCatalog || changes.remotePresetWords) {
        refreshPresetSummary();
      }
    });
  }

  censorStyleSelect.addEventListener('change', () => {
    updatePreview();
    saveSettings('Tersimpan otomatis & diterapkan!');
  });

  censorBoldCheckbox.addEventListener('change', () => {
    updatePreview();
    saveSettings('Tersimpan otomatis & diterapkan!');
  });

  censorItalicCheckbox.addEventListener('change', () => {
    updatePreview();
    saveSettings('Tersimpan otomatis & diterapkan!');
  });

  fontSizeEnabledCheckbox.addEventListener('change', () => {
    updatePreview();
    saveSettings('Tersimpan otomatis & diterapkan!');
  });

  fontSizeInput.addEventListener('input', () => {
    fontSizeEnabledCheckbox.checked = true;
    updatePreview();
    scheduleAutoSave(150);
  });

  fontSizeInput.addEventListener('blur', () => {
    fontSizeInput.value = String(
      clampNumber(fontSizeInput.value, 8, 100, DEFAULT_FONT_SIZE)
    );
    updatePreview();
  });

  bindColorControls({
    enabledCheckbox: textColorEnabledCheckbox,
    pickerEl: textColorPicker,
    textInputEl: textColorInput,
    defaultHex: DEFAULT_TEXT_COLOR
  });

  bindColorControls({
    enabledCheckbox: bgColorEnabledCheckbox,
    pickerEl: bgColorPicker,
    textInputEl: bgColorInput,
    defaultHex: DEFAULT_BG_COLOR
  });

  bgTransparencyRange.addEventListener('input', () => {
    bgColorEnabledCheckbox.checked = true;
    updatePreview();
    scheduleAutoSave(80);
  });

  bgPaddingInput.addEventListener('input', () => {
    bgColorEnabledCheckbox.checked = true;
    updatePreview();
    scheduleAutoSave(150);
  });

  bgPaddingInput.addEventListener('blur', () => {
    bgPaddingInput.value = String(
      clampNumber(bgPaddingInput.value, 0, 50, DEFAULT_BG_PADDING)
    );
    updatePreview();
  });

  revealModeSelect.addEventListener('change', () => {
    previewPinned = false;
    updatePreview();
    saveSettings('Tersimpan otomatis & diterapkan!');
  });

  stylePreview.addEventListener('mouseenter', () => {
    const mode = revealModeSelect.value;
    if (mode === 'hover' || mode === 'both') {
      stylePreview.textContent = PREVIEW_ORIGINAL[censorStyleSelect.value] || 'spoiler';
    }
  });

  stylePreview.addEventListener('mouseleave', () => {
    const mode = revealModeSelect.value;
    if ((mode === 'hover' || mode === 'both') && !previewPinned) {
      stylePreview.textContent = PREVIEW_TEXT[censorStyleSelect.value] || '*******';
    }
  });

  stylePreview.addEventListener('click', () => {
    const mode = revealModeSelect.value;
    if (mode === 'click' || mode === 'both') {
      previewPinned = !previewPinned;
      updatePreview();
    }
  });

  // Pastikan perubahan yang tertunda tetap tersimpan jika popup langsung ditutup
  window.addEventListener('pagehide', () => {
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
      autoSaveTimer = null;
      chrome.storage.local.set(collectSettings());
    }
  });

  // Simpan langsung saat tombol Simpan diklik
  saveBtn.addEventListener('click', () => {
    saveSettings('Tersimpan & diterapkan ke halaman!');
  });
});
