(function (global) {
  const REMOTE_OWNER = 'maskodingku';
  const REMOTE_REPO = 'Sensor-Kata-Otomatis';
  const REMOTE_BRANCH = 'main';
  const REMOTE_BASE_URL =
    `https://raw.githubusercontent.com/${REMOTE_OWNER}/${REMOTE_REPO}/${REMOTE_BRANCH}/`;
  const GITHUB_REF_API_URL =
    `https://api.github.com/repos/${REMOTE_OWNER}/${REMOTE_REPO}/git/ref/heads/${REMOTE_BRANCH}`;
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

  async function resolveLatestRemoteSource() {
    try {
      const refRes = await fetchWithTimeout(`${GITHUB_REF_API_URL}?t=${Date.now()}`, 8000);
      if (refRes.ok) {
        const refData = await refRes.json();
        const sha = refData && refData.object && refData.object.sha;
        if (typeof sha === 'string' && /^[0-9a-f]{7,40}$/i.test(sha)) {
          return {
            baseUrl: `https://raw.githubusercontent.com/${REMOTE_OWNER}/${REMOTE_REPO}/${sha}/`,
            commitSha: sha,
            useCacheBuster: false
          };
        }
      }
    } catch (err) {
      // Fallback ke branch main jika GitHub API tidak terjangkau / rate-limited
    }
    return {
      baseUrl: REMOTE_BASE_URL,
      commitSha: null,
      useCacheBuster: true
    };
  }

  function buildRemoteFileUrl(source, filePath) {
    const url = `${source.baseUrl}${filePath}`;
    return source.useCacheBuster ? `${url}?t=${Date.now()}` : url;
  }

  async function clearPresetCache() {
    await new Promise((resolve) => {
      chrome.storage.local.remove(
        ['remotePresetCatalog', 'remotePresetWords', 'remotePresetUpdatedAt', 'remotePresetCommitSha'],
        resolve
      );
    });
  }

  async function syncPresetsFromRemote() {
    const source = await resolveLatestRemoteSource();
    const catalogUrl = buildRemoteFileUrl(source, 'teks-sensor/presets.json');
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
        const fileRes = await fetchWithTimeout(buildRemoteFileUrl(source, preset.file));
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
      remotePresetUpdatedAt: Date.now(),
      remotePresetCommitSha: source.commitSha || null
    };

    await new Promise((resolve) => {
      chrome.storage.local.set(nextPayload, resolve);
    });

    return {
      catalog: validCatalog,
      wordsMap: remotePresetWords,
      updatedAt: nextPayload.remotePresetUpdatedAt,
      commitSha: nextPayload.remotePresetCommitSha,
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
    clearPresetCache,
    syncPresetsFromRemote,
    maybeAutoSyncPresets
  };
})(typeof window !== 'undefined' ? window : globalThis);
