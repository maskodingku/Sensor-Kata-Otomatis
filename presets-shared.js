(function (global) {
  const REMOTE_BASE_URL =
    'https://raw.githubusercontent.com/maskodingku/Sensor-Kata-Otomatis/main/';
  const AUTO_UPDATE_INTERVAL_MS = 24 * 60 * 60 * 1000;

  function parseWordList(rawText) {
    return (rawText || '')
      .split(/[\r\n,]+/)
      .map((word) => word.trim())
      .filter((word) => word.length > 0);
  }

  function formatPresetLabel(fileName) {
    return (fileName || '')
      .replace(/\.txt$/i, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function isSafePresetPath(filePath) {
    return typeof filePath === 'string' && /^teks-sensor\/[^/\\]+\.txt$/i.test(filePath.trim());
  }

  function scanPackageTeksSensorFolder() {
    return new Promise((resolve) => {
      if (typeof chrome === 'undefined' || !chrome.runtime || !chrome.runtime.getPackageDirectoryEntry) {
        resolve([]);
        return;
      }
      try {
        chrome.runtime.getPackageDirectoryEntry((rootEntry) => {
          if (!rootEntry || chrome.runtime.lastError) {
            resolve([]);
            return;
          }
          rootEntry.getDirectory(
            'teks-sensor',
            { create: false },
            (dirEntry) => {
              const reader = dirEntry.createReader();
              const files = [];
              const readBatch = () => {
                reader.readEntries(
                  (entries) => {
                    if (!entries || entries.length === 0) {
                      resolve(files);
                      return;
                    }
                    for (const entry of entries) {
                      if (entry.isFile && /\.txt$/i.test(entry.name)) {
                        files.push(`teks-sensor/${entry.name}`);
                      }
                    }
                    readBatch();
                  },
                  () => resolve(files)
                );
              };
              readBatch();
            },
            () => resolve([])
          );
        });
      } catch (err) {
        resolve([]);
      }
    });
  }

  async function discoverLocalPresets() {
    const presetMap = new Map();

    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.getURL && typeof fetch === 'function') {
      try {
        const res = await fetch(chrome.runtime.getURL('teks-sensor/presets.json'));
        if (res.ok) {
          const list = await res.json();
          if (Array.isArray(list)) {
            for (const item of list) {
              if (item && isSafePresetPath(item.file)) {
                const filePath = item.file.trim();
                presetMap.set(filePath, {
                  file: filePath,
                  label: item.label || formatPresetLabel(filePath.split('/').pop()),
                  defaultEnabled: Boolean(item.defaultEnabled),
                  source: 'local'
                });
              }
            }
          }
        }
      } catch (err) {
        // Abaikan jika presets.json lokal tidak tersedia
      }
    }

    const scannedFiles = await scanPackageTeksSensorFolder();
    for (const filePath of scannedFiles) {
      if (!presetMap.has(filePath) && isSafePresetPath(filePath)) {
        const fileName = filePath.split('/').pop();
        presetMap.set(filePath, {
          file: filePath,
          label: formatPresetLabel(fileName),
          defaultEnabled: false,
          source: 'local'
        });
      }
    }

    return Array.from(presetMap.values());
  }

  async function buildPresetCatalog(remoteCatalog, remoteWordsMap) {
    const localPresets = await discoverLocalPresets();
    const mergedMap = new Map();

    for (const item of localPresets) {
      mergedMap.set(item.file, { ...item });
    }

    if (Array.isArray(remoteCatalog)) {
      for (const item of remoteCatalog) {
        if (!item || !isSafePresetPath(item.file)) continue;
        const filePath = item.file.trim();
        const existing = mergedMap.get(filePath);
        mergedMap.set(filePath, {
          file: filePath,
          label: item.label || (existing && existing.label) || formatPresetLabel(filePath.split('/').pop()),
          defaultEnabled: typeof item.defaultEnabled === 'boolean'
            ? item.defaultEnabled
            : Boolean(existing && existing.defaultEnabled),
          source: 'remote'
        });
      }
    }

    const presets = Array.from(mergedMap.values());
    await Promise.all(
      presets.map(async (preset) => {
        if (remoteWordsMap && Array.isArray(remoteWordsMap[preset.file])) {
          preset.wordCount = remoteWordsMap[preset.file].length;
          preset.source = 'remote';
          return;
        }
        if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.getURL && typeof fetch === 'function') {
          try {
            const res = await fetch(chrome.runtime.getURL(preset.file));
            if (res.ok) {
              const text = await res.text();
              preset.wordCount = parseWordList(text).length;
            }
          } catch (err) {
            preset.wordCount = null;
          }
        }
      })
    );

    return presets;
  }

  async function fetchWithTimeout(url, timeoutMs = 15000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { cache: 'no-store', signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  async function syncPresetsFromRemote() {
    const catalogUrl = `${REMOTE_BASE_URL}teks-sensor/presets.json`;
    const catalogRes = await fetchWithTimeout(catalogUrl);
    if (!catalogRes.ok) {
      throw new Error(`HTTP ${catalogRes.status}`);
    }

    const rawCatalog = await catalogRes.json();
    if (!Array.isArray(rawCatalog)) {
      throw new Error('Format presets.json tidak valid.');
    }

    const validCatalog = rawCatalog
      .filter((item) => item && isSafePresetPath(item.file))
      .map((item) => ({
        file: item.file.trim(),
        label: (item.label || formatPresetLabel(item.file.split('/').pop())).trim(),
        defaultEnabled: Boolean(item.defaultEnabled)
      }));

    if (validCatalog.length === 0) {
      throw new Error('Daftar file sensor di repo kosong.');
    }

    const remotePresetWords = {};
    await Promise.all(
      validCatalog.map(async (preset) => {
        const fileRes = await fetchWithTimeout(`${REMOTE_BASE_URL}${preset.file}`);
        if (!fileRes.ok) {
          throw new Error(`Gagal unduh ${preset.file} (HTTP ${fileRes.status})`);
        }
        const text = await fileRes.text();
        remotePresetWords[preset.file] = parseWordList(text);
      })
    );

    const prevData = await new Promise((resolve) => {
      chrome.storage.local.get(
        ['remotePresetCatalog', 'remotePresetWords', 'enabledPresetFiles'],
        resolve
      );
    });

    const hasChanged =
      JSON.stringify(prevData.remotePresetCatalog || null) !== JSON.stringify(validCatalog) ||
      JSON.stringify(prevData.remotePresetWords || null) !== JSON.stringify(remotePresetWords);

    const nextPayload = {
      remotePresetCatalog: validCatalog,
      remotePresetWords,
      remotePresetUpdatedAt: Date.now()
    };

    // Jika user sudah punya pilihan tersimpan dan ada preset baru dengan defaultEnabled, jangan menimpa yang lama secara paksa
    // kecuali belum pernah punya enabledPresetFiles sama sekali
    await new Promise((resolve) => {
      chrome.storage.local.set(nextPayload, resolve);
    });

    return {
      catalog: validCatalog,
      wordsMap: remotePresetWords,
      updatedAt: nextPayload.remotePresetUpdatedAt,
      hasChanged
    };
  }

  function maybeAutoSyncPresets(lastUpdatedAt) {
    const last = Number(lastUpdatedAt) || 0;
    if (Date.now() - last < AUTO_UPDATE_INTERVAL_MS) {
      return Promise.resolve(null);
    }
    return syncPresetsFromRemote().catch(() => null);
  }

  async function getPresetWords(filePath, remoteWordsMap) {
    if (remoteWordsMap && Array.isArray(remoteWordsMap[filePath])) {
      return remoteWordsMap[filePath];
    }
    if (
      isSafePresetPath(filePath) &&
      typeof chrome !== 'undefined' &&
      chrome.runtime &&
      chrome.runtime.getURL &&
      typeof fetch === 'function'
    ) {
      const res = await fetch(chrome.runtime.getURL(filePath));
      if (res.ok) {
        const text = await res.text();
        return parseWordList(text);
      }
    }
    return [];
  }

  global.SensorPresets = {
    REMOTE_BASE_URL,
    parseWordList,
    formatPresetLabel,
    buildPresetCatalog,
    getPresetWords,
    syncPresetsFromRemote,
    maybeAutoSyncPresets
  };
})(typeof window !== 'undefined' ? window : globalThis);
