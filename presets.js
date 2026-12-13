document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.tab-btn[data-tab]');
  const tabDefaultPanel = document.getElementById('tabDefault');
  const tabCustomPanel = document.getElementById('tabCustom');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      tabButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      tabDefaultPanel.classList.toggle('active', targetTab === 'default');
      tabCustomPanel.classList.toggle('active', targetTab === 'custom');
    });
  });

  const checkUpdateBtn = document.getElementById('checkUpdateBtn');
  const clearCacheBtn = document.getElementById('clearCacheBtn');
  const updateMeta = document.getElementById('updateMeta');
  const presetListContainer = document.getElementById('presetList');
  const statusDiv = document.getElementById('status');

  const viewerModal = document.getElementById('viewerModal');
  const viewerTitle = document.getElementById('viewerTitle');
  const viewerSubtitle = document.getElementById('viewerSubtitle');
  const closeViewerBtn = document.getElementById('closeViewerBtn');
  const viewerSearch = document.getElementById('viewerSearch');
  const viewerTextarea = document.getElementById('viewerTextarea');
  const copyWordsBtn = document.getElementById('copyWordsBtn');
  const downloadWordsBtn = document.getElementById('downloadWordsBtn');
  const viewerStatus = document.getElementById('viewerStatus');

  const {
    buildPresetCatalog,
    getPresetWords,
    clearPresetCache,
    syncPresetsFromRemote,
    maybeAutoSyncPresets
  } = window.SensorPresets;

  let statusTimer = null;
  let viewerStatusTimer = null;
  let currentRemoteWords = null;
  let currentViewerPreset = null;
  let currentViewerWords = [];

  function showStatus(message, isError = false) {
    statusDiv.textContent = message;
    statusDiv.classList.toggle('error', isError);
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      statusDiv.textContent = '';
    }, 3000);
  }

  function showViewerStatus(message) {
    viewerStatus.textContent = message;
    if (viewerStatusTimer) clearTimeout(viewerStatusTimer);
    viewerStatusTimer = setTimeout(() => {
      viewerStatus.textContent = '';
    }, 2500);
  }

  function renderViewerContent() {
    const query = viewerSearch.value.trim().toLowerCase();
    const filtered = query
      ? currentViewerWords.filter((word) => word.toLowerCase().includes(query))
      : currentViewerWords;

    viewerTextarea.value = filtered.join('\n');
    if (currentViewerPreset) {
      const fileName = currentViewerPreset.file.split('/').pop();
      viewerSubtitle.textContent = query
        ? `${fileName} • ${filtered.length} dari ${currentViewerWords.length} kata`
        : `${fileName} • ${currentViewerWords.length} kata`;
    }
  }

  async function openViewer(preset) {
    currentViewerPreset = preset;
    viewerTitle.textContent = preset.label;
    viewerSubtitle.textContent = 'Memuat daftar kata...';
    viewerSearch.value = '';
    viewerTextarea.value = '';
    viewerStatus.textContent = '';
    viewerModal.classList.add('open');

    const words = await getPresetWords(preset.file, currentRemoteWords);
    currentViewerWords = words;
    renderViewerContent();
  }

  function closeViewer() {
    viewerModal.classList.remove('open');
  }

  function formatTimestamp(ts) {
    if (!ts) return 'Belum pernah sinkron dari repo (pakai bawaan lokal)';
    const date = new Date(Number(ts));
    return `Terakhir diperbarui dari repo: ${date.toLocaleString('id-ID')}`;
  }

  function saveEnabledPresets() {
    const enabledPresetFiles = Array.from(
      presetListContainer.querySelectorAll('input[data-preset-file]:checked')
    ).map((input) => input.getAttribute('data-preset-file'));

    chrome.storage.local.set({ enabledPresetFiles }, () => {
      showStatus('Pengaturan tersimpan otomatis & diterapkan!');
    });
  }

  function renderPresets(presets, savedEnabledFiles) {
    presetListContainer.innerHTML = '';

    if (!presets || presets.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'preset-meta';
      empty.textContent = 'Tidak ada file sensor tersedia.';
      presetListContainer.appendChild(empty);
      return;
    }

    const hasSavedSelection = Array.isArray(savedEnabledFiles);
    const enabledSet = new Set(hasSavedSelection ? savedEnabledFiles : []);

    for (const preset of presets) {
      const item = document.createElement('div');
      item.className = 'preset-item';

      const topRow = document.createElement('div');
      topRow.className = 'preset-top-row';

      const title = document.createElement('span');
      title.className = 'preset-title';
      title.textContent = preset.label;

      const badge = document.createElement('span');
      badge.className = `preset-badge${preset.source === 'remote' ? ' remote' : ''}`;
      badge.textContent = preset.source === 'remote' ? 'Repo' : 'Lokal';

      topRow.appendChild(title);
      topRow.appendChild(badge);

      const bottomRow = document.createElement('div');
      bottomRow.className = 'preset-bottom-row';

      const meta = document.createElement('div');
      meta.className = 'preset-meta';
      const fileName = preset.file.split('/').pop();
      meta.textContent = Number.isFinite(preset.wordCount)
        ? `${fileName} • ${preset.wordCount} kata`
        : fileName;

      const actions = document.createElement('div');
      actions.className = 'preset-actions';

      const viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.className = 'view-btn';
      viewBtn.textContent = 'View';
      viewBtn.addEventListener('click', () => openViewer(preset));

      const switchLabel = document.createElement('label');
      switchLabel.className = 'switch';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.setAttribute('data-preset-file', preset.file);
      checkbox.checked = hasSavedSelection
        ? enabledSet.has(preset.file)
        : Boolean(preset.defaultEnabled);

      checkbox.addEventListener('change', saveEnabledPresets);

      const slider = document.createElement('span');
      slider.className = 'switch-slider';

      switchLabel.appendChild(checkbox);
      switchLabel.appendChild(slider);

      actions.appendChild(viewBtn);
      actions.appendChild(switchLabel);

      bottomRow.appendChild(meta);
      bottomRow.appendChild(actions);

      item.appendChild(topRow);
      item.appendChild(bottomRow);
      presetListContainer.appendChild(item);
    }
  }

  async function loadAndRender() {
    const data = await new Promise((resolve) => {
      chrome.storage.local.get(
        ['enabledPresetFiles', 'remotePresetCatalog', 'remotePresetWords', 'remotePresetUpdatedAt'],
        resolve
      );
    });

    currentRemoteWords = data.remotePresetWords || null;
    updateMeta.textContent = formatTimestamp(data.remotePresetUpdatedAt);
    const presets = await buildPresetCatalog(data.remotePresetCatalog, data.remotePresetWords);
    renderPresets(presets, data.enabledPresetFiles);
    return data;
  }

  viewerSearch.addEventListener('input', renderViewerContent);
  closeViewerBtn.addEventListener('click', closeViewer);
  viewerModal.addEventListener('click', (e) => {
    if (e.target === viewerModal) {
      closeViewer();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && viewerModal.classList.contains('open')) {
      closeViewer();
    }
  });

  copyWordsBtn.addEventListener('click', async () => {
    const text = viewerTextarea.value;
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      viewerTextarea.select();
      document.execCommand('copy');
    }
    showViewerStatus('Daftar kata berhasil disalin ke clipboard!');
  });

  downloadWordsBtn.addEventListener('click', () => {
    if (!currentViewerPreset) return;
    const text = viewerTextarea.value;
    if (!text) return;

    const fileName = currentViewerPreset.file.split('/').pop() || 'daftar-kata-sensor.txt';
    const blob = new Blob([text + '\n'], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    showViewerStatus(`Berhasil mengunduh ${fileName}!`);
  });

  async function runForcedUpdate(clearedCacheFirst = false) {
    checkUpdateBtn.disabled = true;
    clearCacheBtn.disabled = true;
    checkUpdateBtn.textContent = 'Memeriksa update...';

    try {
      if (clearedCacheFirst) {
        await clearPresetCache();
      }
      const result = await syncPresetsFromRemote();
      await loadAndRender();
      const shaLabel = result.commitSha ? ` [${result.commitSha.slice(0, 7)}]` : '';
      if (clearedCacheFirst) {
        showStatus(`Cache dibersihkan & berhasil update paksa (${result.catalog.length} file)${shaLabel}.`);
      } else if (result.hasChanged) {
        showStatus(`Berhasil diperbarui! ${result.catalog.length} file disinkronkan${shaLabel}.`);
      } else {
        showStatus(`Daftar sudah versi terbaru (${result.catalog.length} file)${shaLabel}.`);
      }
    } catch (err) {
      if (clearedCacheFirst) {
        await loadAndRender();
      }
      showStatus(`Gagal cek update: ${err.message || 'periksa koneksi internet.'}`, true);
    } finally {
      checkUpdateBtn.disabled = false;
      clearCacheBtn.disabled = false;
      checkUpdateBtn.textContent = 'Cek Update List File Sensor';
    }
  }

  checkUpdateBtn.addEventListener('click', () => runForcedUpdate(false));
  clearCacheBtn.addEventListener('click', () => runForcedUpdate(true));

  loadAndRender().then((data) => {
    maybeAutoSyncPresets(data.remotePresetUpdatedAt).then((synced) => {
      if (synced && synced.hasChanged) {
        loadAndRender();
        showStatus(`Daftar sensor otomatis diperbarui (${synced.catalog.length} file).`);
      }
    });
  });
});
