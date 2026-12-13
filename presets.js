document.addEventListener('DOMContentLoaded', () => {
  const checkUpdateBtn = document.getElementById('checkUpdateBtn');
  const updateMeta = document.getElementById('updateMeta');
  const presetListContainer = document.getElementById('presetList');
  const statusDiv = document.getElementById('status');

  const {
    buildPresetCatalog,
    syncPresetsFromRemote,
    maybeAutoSyncPresets
  } = window.SensorPresets;

  let statusTimer = null;

  function showStatus(message, isError = false) {
    statusDiv.textContent = message;
    statusDiv.classList.toggle('error', isError);
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      statusDiv.textContent = '';
    }, 3000);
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

      const info = document.createElement('div');
      info.className = 'preset-info';

      const titleRow = document.createElement('div');
      titleRow.className = 'preset-title-row';

      const title = document.createElement('span');
      title.className = 'preset-title';
      title.textContent = preset.label;

      const badge = document.createElement('span');
      badge.className = `preset-badge${preset.source === 'remote' ? ' remote' : ''}`;
      badge.textContent = preset.source === 'remote' ? 'Repo' : 'Lokal';

      titleRow.appendChild(title);
      titleRow.appendChild(badge);

      const meta = document.createElement('div');
      meta.className = 'preset-meta';
      const fileName = preset.file.split('/').pop();
      meta.textContent = Number.isFinite(preset.wordCount)
        ? `${fileName} • ${preset.wordCount} kata`
        : fileName;

      info.appendChild(titleRow);
      info.appendChild(meta);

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

      item.appendChild(info);
      item.appendChild(switchLabel);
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

    updateMeta.textContent = formatTimestamp(data.remotePresetUpdatedAt);
    const presets = await buildPresetCatalog(data.remotePresetCatalog, data.remotePresetWords);
    renderPresets(presets, data.enabledPresetFiles);
    return data;
  }

  checkUpdateBtn.addEventListener('click', async () => {
    checkUpdateBtn.disabled = true;
    checkUpdateBtn.textContent = 'Memeriksa update...';

    try {
      const result = await syncPresetsFromRemote();
      await loadAndRender();
      if (result.hasChanged) {
        showStatus(`Berhasil diperbarui! ${result.catalog.length} file sensor disinkronkan.`);
      } else {
        showStatus(`Daftar sudah versi terbaru (${result.catalog.length} file sensor).`);
      }
    } catch (err) {
      showStatus(`Gagal cek update: ${err.message || 'periksa koneksi internet.'}`, true);
    } finally {
      checkUpdateBtn.disabled = false;
      checkUpdateBtn.textContent = 'Cek Update List File Sensor';
    }
  });

  loadAndRender().then((data) => {
    maybeAutoSyncPresets(data.remotePresetUpdatedAt).then((synced) => {
      if (synced && synced.hasChanged) {
        loadAndRender();
        showStatus(`Daftar sensor otomatis diperbarui (${synced.catalog.length} file).`);
      }
    });
  });
});
