document.addEventListener('DOMContentLoaded', () => {
  const addListBtn = document.getElementById('addListBtn');
  const formCard = document.getElementById('formCard');
  const formHeading = document.getElementById('formHeading');
  const listTitleInput = document.getElementById('listTitleInput');
  const titleError = document.getElementById('titleError');
  const addViaUrlBtn = document.getElementById('addViaUrlBtn');
  const addViaFileBtn = document.getElementById('addViaFileBtn');
  const customFileInput = document.getElementById('customFileInput');
  const urlImportBox = document.getElementById('urlImportBox');
  const urlImportInput = document.getElementById('urlImportInput');
  const confirmUrlBtn = document.getElementById('confirmUrlBtn');
  const cancelUrlBtn = document.getElementById('cancelUrlBtn');
  const listWordsInput = document.getElementById('listWordsInput');
  const saveListBtn = document.getElementById('saveListBtn');
  const cancelFormBtn = document.getElementById('cancelFormBtn');
  const customListContainer = document.getElementById('customListContainer');
  const statusDiv = document.getElementById('customStatus') || document.getElementById('status');

  const { parseWordList } = window.SensorPresets;

  let customLists = [];
  let editingId = null;
  let statusTimer = null;

  function showStatus(message, isError = false) {
    statusDiv.textContent = message;
    statusDiv.classList.toggle('error', isError);
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      statusDiv.textContent = '';
    }, 3000);
  }

  function normalizeTitle(title) {
    return (title || '').trim().replace(/\s+/g, ' ').toLowerCase();
  }

  function hasDuplicateTitle(title, excludeId = null) {
    const target = normalizeTitle(title);
    return customLists.some(
      (item) => item.id !== excludeId && normalizeTitle(item.title) === target
    );
  }

  function deduplicateWords(words) {
    const seen = new Set();
    const result = [];
    for (const word of words) {
      const key = word.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        result.push(word);
      }
    }
    return result;
  }

  function validateTitleLive() {
    const raw = listTitleInput.value.trim().replace(/\s+/g, ' ');
    const isDuplicate = Boolean(raw) && hasDuplicateTitle(raw, editingId);

    listTitleInput.classList.toggle('invalid', isDuplicate);
    titleError.classList.toggle('visible', isDuplicate);
    titleError.textContent = isDuplicate
      ? `Judul "${raw}" sudah ada, ubah judulnya.`
      : '';
    saveListBtn.disabled = isDuplicate;
    return !isDuplicate;
  }

  function openForm(itemToEdit = null) {
    if (itemToEdit) {
      editingId = itemToEdit.id;
      formHeading.textContent = 'Edit List Sensor';
      listTitleInput.value = itemToEdit.title || '';
      listWordsInput.value = Array.isArray(itemToEdit.words) ? itemToEdit.words.join('\n') : '';
    } else {
      editingId = null;
      formHeading.textContent = 'Tambah List Sensor Baru';
      listTitleInput.value = '';
      listWordsInput.value = '';
    }
    validateTitleLive();
    formCard.classList.add('open');
    listTitleInput.focus();
  }

  function closeUrlImportBox() {
    urlImportInput.value = '';
    urlImportBox.classList.remove('open');
  }

  function appendImportedWords(rawText, sourceLabel) {
    const incoming = parseWordList(rawText);
    if (incoming.length === 0) {
      showStatus(`Tidak ada kata valid dari ${sourceLabel}.`, true);
      return false;
    }
    const existing = parseWordList(listWordsInput.value);
    const merged = deduplicateWords([...existing, ...incoming]);
    listWordsInput.value = merged.join('\n');
    showStatus(`Berhasil menambahkan ${incoming.length} kata dari ${sourceLabel} (total ${merged.length} kata)!`);
    return true;
  }

  function isValidHttpUrl(rawUrl) {
    try {
      const parsed = new URL((rawUrl || '').trim());
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch (err) {
      return false;
    }
  }

  function closeForm() {
    editingId = null;
    listTitleInput.value = '';
    listWordsInput.value = '';
    closeUrlImportBox();
    validateTitleLive();
    formCard.classList.remove('open');
  }

  function persistLists(message) {
    chrome.storage.local.set({ customSensorLists: customLists }, () => {
      renderLists();
      if (message) showStatus(message);
    });
  }

  function renderLists() {
    customListContainer.innerHTML = '';

    if (!customLists || customLists.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Belum ada Sensor Custom. Klik "+ Add List Sensor Teks" untuk menambah.';
      customListContainer.appendChild(empty);
      return;
    }

    for (const item of customLists) {
      const card = document.createElement('div');
      card.className = 'custom-item';

      const topRow = document.createElement('div');
      topRow.className = 'custom-top-row';

      const title = document.createElement('span');
      title.className = 'custom-title';
      title.textContent = item.title;

      const badge = document.createElement('span');
      badge.className = 'custom-badge';
      badge.textContent = 'Custom';

      topRow.appendChild(title);
      topRow.appendChild(badge);

      const bottomRow = document.createElement('div');
      bottomRow.className = 'custom-bottom-row';

      const wordCount = Array.isArray(item.words) ? item.words.length : 0;
      const meta = document.createElement('div');
      meta.className = 'custom-meta';
      meta.textContent = `${wordCount} kata`;

      const actions = document.createElement('div');
      actions.className = 'custom-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'mini-btn';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => openForm(item));

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'mini-btn danger';
      deleteBtn.textContent = 'Hapus';
      deleteBtn.addEventListener('click', () => {
        customLists = customLists.filter((entry) => entry.id !== item.id);
        if (editingId === item.id) closeForm();
        else validateTitleLive();
        persistLists(`List "${item.title}" dihapus.`);
      });

      const switchLabel = document.createElement('label');
      switchLabel.className = 'switch';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = Boolean(item.enabled);
      checkbox.addEventListener('change', () => {
        item.enabled = checkbox.checked;
        persistLists('Pengaturan tersimpan otomatis & diterapkan!');
      });

      const slider = document.createElement('span');
      slider.className = 'switch-slider';

      switchLabel.appendChild(checkbox);
      switchLabel.appendChild(slider);

      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);
      actions.appendChild(switchLabel);

      bottomRow.appendChild(meta);
      bottomRow.appendChild(actions);

      card.appendChild(topRow);
      card.appendChild(bottomRow);
      customListContainer.appendChild(card);
    }
  }

  addListBtn.addEventListener('click', () => {
    openForm(null);
  });

  listTitleInput.addEventListener('input', validateTitleLive);

  addViaUrlBtn.addEventListener('click', () => {
    urlImportBox.classList.add('open');
    urlImportInput.focus();
  });

  cancelUrlBtn.addEventListener('click', closeUrlImportBox);

  async function handleAddViaUrl() {
    const rawUrl = urlImportInput.value.trim();
    if (!isValidHttpUrl(rawUrl)) {
      showStatus('Masukkan URL http:// atau https:// yang valid.', true);
      urlImportInput.focus();
      return;
    }

    confirmUrlBtn.disabled = true;
    confirmUrlBtn.textContent = '...';

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(rawUrl, { cache: 'no-store', signal: controller.signal });
      if (!response.ok) {
        showStatus(`Gagal mengambil URL (HTTP ${response.status}).`, true);
        return;
      }
      const contentType = (response.headers.get('content-type') || '').toLowerCase();
      if (contentType.includes('text/html') || contentType.includes('application/xhtml+xml')) {
        showStatus('URL mengembalikan HTML, gunakan tautan teks mentah (.txt).', true);
        return;
      }
      const text = await response.text();
      if (appendImportedWords(text, 'URL')) {
        closeUrlImportBox();
      }
    } catch (err) {
      if (err && err.name === 'AbortError') {
        showStatus('Waktu pengambilan URL habis (timeout).', true);
      } else {
        showStatus('Gagal mengambil daftar kata dari URL.', true);
      }
    } finally {
      clearTimeout(timeoutId);
      confirmUrlBtn.disabled = false;
      confirmUrlBtn.textContent = 'Add';
    }
  }

  confirmUrlBtn.addEventListener('click', handleAddViaUrl);
  urlImportInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddViaUrl();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeUrlImportBox();
    }
  });

  addViaFileBtn.addEventListener('click', () => {
    customFileInput.value = '';
    customFileInput.click();
  });

  customFileInput.addEventListener('change', async () => {
    const file = customFileInput.files && customFileInput.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      appendImportedWords(text, 'file');
    } catch (err) {
      showStatus('Gagal membaca file .txt.', true);
    }
  });

  cancelFormBtn.addEventListener('click', closeForm);

  saveListBtn.addEventListener('click', () => {
    const title = listTitleInput.value.trim().replace(/\s+/g, ' ');
    const words = deduplicateWords(parseWordList(listWordsInput.value));

    if (!title) {
      showStatus('Judul tidak boleh kosong.', true);
      listTitleInput.focus();
      return;
    }
    if (hasDuplicateTitle(title, editingId)) {
      showStatus(`Judul "${title}" sudah ada, gunakan judul lain.`, true);
      listTitleInput.focus();
      listTitleInput.select();
      return;
    }
    if (words.length === 0) {
      showStatus('Masukkan minimal 1 kata untuk disensor.', true);
      listWordsInput.focus();
      return;
    }

    if (editingId) {
      customLists = customLists.map((item) =>
        item.id === editingId
          ? { ...item, title, words }
          : item
      );
      closeForm();
      persistLists(`List "${title}" diperbarui (${words.length} kata)!`);
    } else {
      const newItem = {
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title,
        words,
        enabled: true
      };
      customLists = [newItem, ...customLists];
      closeForm();
      persistLists(`List "${title}" disimpan (${words.length} kata)!`);
    }
  });

  chrome.storage.local.get(['customSensorLists'], (result) => {
    customLists = Array.isArray(result.customSensorLists) ? result.customSensorLists : [];
    renderLists();
  });
});
