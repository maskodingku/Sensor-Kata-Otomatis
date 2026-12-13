document.addEventListener('DOMContentLoaded', () => {
  const extVersionBadge = document.getElementById('extVersion');
  const wordListTextarea = document.getElementById('wordList');
  const importBtn = document.getElementById('importBtn');
  const exportBtn = document.getElementById('exportBtn');
  const importFileInput = document.getElementById('importFileInput');
  const advanceSummaryText = document.getElementById('advanceSummaryText');
  const advanceSummaryMeta = document.getElementById('advanceSummaryMeta');
  const advanceSettingBtn = document.getElementById('advanceSettingBtn');
  const censorStyleSelect = document.getElementById('censorStyle');
  const styleSummaryText = document.getElementById('styleSummaryText');
  const styleSummaryMeta = document.getElementById('styleSummaryMeta');
  const styleSettingBtn = document.getElementById('styleSettingBtn');
  const revealModeSelect = document.getElementById('revealMode');

  const stylePreview = document.getElementById('stylePreview');
  const saveBtn = document.getElementById('saveBtn');
  const statusDiv = document.getElementById('status');

  const {
    PREVIEW_TEXT,
    PREVIEW_ORIGINAL,
    STYLE_STORAGE_KEYS,
    applyPreviewStyles,
    summarizeStyleSettings
  } = window.SensorStyleHelpers;

  let statusTimer = null;
  let autoSaveTimer = null;
  let previewPinned = false;
  let isSelfSaving = false;
  let currentStyleState = {};

  if (extVersionBadge && typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.getManifest) {
    const manifest = chrome.runtime.getManifest();
    if (manifest && manifest.version) {
      extVersionBadge.textContent = `v${manifest.version}`;
    }
  }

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

  function updatePreview() {
    const censorStyle = censorStyleSelect.value;
    const revealMode = revealModeSelect.value;
    if (revealMode === 'none') {
      previewPinned = false;
    }
    applyPreviewStyles(stylePreview, currentStyleState, {
      censorStyle,
      revealMode,
      pinned: previewPinned
    });
  }

  function refreshStyleSummary() {
    const summary = summarizeStyleSettings(currentStyleState);
    styleSummaryText.textContent = summary.title;
    styleSummaryMeta.textContent = summary.meta;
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
    return {
      blockedWords: parseWordList(wordListTextarea.value),
      censorStyle: censorStyleSelect.value || 'full',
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

  async function refreshAdvanceSummary(dataOverride) {
    const data = dataOverride || await new Promise((resolve) => {
      chrome.storage.local.get(
        ['enabledPresetFiles', 'customSensorLists', 'remotePresetCatalog', 'remotePresetWords', 'remotePresetUpdatedAt'],
        resolve
      );
    });

    const customLists = Array.isArray(data.customSensorLists) ? data.customSensorLists : [];
    const activeCustom = customLists.filter((item) => item && item.enabled);

    let activePresets = [];
    let totalPresets = 0;
    if (window.SensorPresets) {
      const presets = await window.SensorPresets.buildPresetCatalog(
        data.remotePresetCatalog,
        data.remotePresetWords
      );
      totalPresets = presets.length;
      const hasSavedSelection = Array.isArray(data.enabledPresetFiles);
      const enabledSet = new Set(hasSavedSelection ? data.enabledPresetFiles : []);
      activePresets = presets.filter((p) =>
        hasSavedSelection ? enabledSet.has(p.file) : Boolean(p.defaultEnabled)
      );
    }

    const presetWords = activePresets.reduce((sum, p) => sum + (p.wordCount || 0), 0);
    const customWords = activeCustom.reduce(
      (sum, item) => sum + (Array.isArray(item.words) ? item.words.length : 0),
      0
    );
    const totalWords = presetWords + customWords;

    advanceSummaryText.textContent = `${activePresets.length}/${totalPresets} default • ${activeCustom.length}/${customLists.length} custom aktif`;

    const activeNames = [
      ...activePresets.map((p) => p.label),
      ...activeCustom.map((c) => c.title)
    ];

    if (activeNames.length === 0) {
      advanceSummaryMeta.textContent = 'Belum ada daftar sensor advance aktif';
    } else {
      advanceSummaryMeta.textContent = activeNames.join(', ') +
        (totalWords > 0 ? ` (${totalWords} kata)` : '');
    }
  }

  function applyStyleStateFromStorage(data) {
    for (const key of STYLE_STORAGE_KEYS) {
      if (key in data) {
        currentStyleState[key] = data[key];
      }
    }
    refreshStyleSummary();
    updatePreview();
  }

  // Ambil pengaturan yang sudah tersimpan saat popup dibuka
  chrome.storage.local.get(
    [
      'blockedWords',
      'enabledPresetFiles',
      'customSensorLists',
      'remotePresetCatalog',
      'remotePresetWords',
      'remotePresetUpdatedAt',
      'censorStyle',
      'censorRevealMode',
      ...STYLE_STORAGE_KEYS
    ],
    (result) => {
      if (result.blockedWords && Array.isArray(result.blockedWords)) {
        wordListTextarea.value = result.blockedWords.join('\n');
      }

      censorStyleSelect.value = result.censorStyle || 'full';
      revealModeSelect.value = result.censorRevealMode || 'none';

      applyStyleStateFromStorage(result);
      refreshAdvanceSummary(result);

      if (window.SensorPresets) {
        window.SensorPresets.maybeAutoSyncPresets(result.remotePresetUpdatedAt).then((synced) => {
          if (synced && synced.hasChanged) {
            refreshAdvanceSummary();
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

  function openExtensionPopupWindow(pageName, windowName, width, height) {
    if (typeof chrome !== 'undefined' && chrome.windows && chrome.windows.create && chrome.runtime && chrome.runtime.getURL) {
      chrome.windows.create({
        url: chrome.runtime.getURL(pageName),
        type: 'popup',
        width,
        height
      });
    } else if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.getURL) {
      window.open(chrome.runtime.getURL(pageName), windowName, `width=${width},height=${height}`);
    }
  }

  advanceSettingBtn.addEventListener('click', () => {
    openExtensionPopupWindow('presets.html', 'sensorKataAdvance', 440, 560);
  });

  styleSettingBtn.addEventListener('click', () => {
    openExtensionPopupWindow('style-settings.html', 'sensorKataStyle', 360, 520);
  });

  importBtn.addEventListener('click', () => {
    openExtensionPopupWindow('import.html', 'sensorKataImport', 380, 375);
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
      if (
        changes.enabledPresetFiles ||
        changes.remotePresetCatalog ||
        changes.remotePresetWords ||
        changes.customSensorLists
      ) {
        refreshAdvanceSummary();
      }
      let hasStyleChange = false;
      for (const key of STYLE_STORAGE_KEYS) {
        if (changes[key]) {
          currentStyleState[key] = changes[key].newValue;
          hasStyleChange = true;
        }
      }
      if (hasStyleChange) {
        refreshStyleSummary();
        updatePreview();
      }
    });
  }

  censorStyleSelect.addEventListener('change', () => {
    updatePreview();
    saveSettings('Tersimpan otomatis & diterapkan!');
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
