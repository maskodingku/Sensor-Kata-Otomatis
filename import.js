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

function isValidHttpUrl(rawUrl) {
  try {
    const parsed = new URL((rawUrl || '').trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch (err) {
    return false;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const dropZone = document.getElementById('dropZone');
  const pickFileBtn = document.getElementById('pickFileBtn');
  const fileInput = document.getElementById('fileInput');
  const urlInput = document.getElementById('urlInput');
  const importUrlBtn = document.getElementById('importUrlBtn');
  const statusDiv = document.getElementById('status');

  function setStatus(message, isError = false) {
    statusDiv.textContent = message;
    statusDiv.classList.toggle('error', isError);
  }

  function applyImportedText(rawText, emptyMessage) {
    const importedWords = parseWordList(rawText);

    if (importedWords.length === 0) {
      setStatus(emptyMessage, true);
      return;
    }

    const modeEl = document.querySelector('input[name="importMode"]:checked');
    const mode = modeEl ? modeEl.value : 'merge';

    chrome.storage.local.get(['blockedWords'], (result) => {
      const currentWords = Array.isArray(result.blockedWords) ? result.blockedWords : [];
      const finalWords = mode === 'replace'
        ? mergeUniqueWords([], importedWords)
        : mergeUniqueWords(currentWords, importedWords);

      chrome.storage.local.set({ blockedWords: finalWords }, () => {
        setStatus(`Berhasil impor ${importedWords.length} kata (total ${finalWords.length} kata)!`);
        setTimeout(() => {
          window.close();
        }, 1200);
      });
    });
  }

  async function handleFile(file) {
    if (!file) return;

    try {
      const text = await file.text();
      applyImportedText(text, 'File kosong atau tidak ada kata yang valid.');
    } catch (err) {
      setStatus('Gagal membaca file .txt.', true);
    }
  }

  async function handleUrlImport() {
    const rawUrl = urlInput.value.trim();
    if (!isValidHttpUrl(rawUrl)) {
      setStatus('Masukkan URL http:// atau https:// yang valid.', true);
      return;
    }

    importUrlBtn.disabled = true;
    importUrlBtn.textContent = 'Mengambil...';
    setStatus('Mengunduh daftar kata dari URL...');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(rawUrl, {
        cache: 'no-store',
        signal: controller.signal
      });

      if (!response.ok) {
        setStatus(`Gagal mengambil URL (HTTP ${response.status}).`, true);
        return;
      }

      const contentType = (response.headers.get('content-type') || '').toLowerCase();
      if (contentType.includes('text/html') || contentType.includes('application/xhtml+xml')) {
        setStatus('URL mengembalikan HTML, gunakan tautan teks mentah (.txt).', true);
        return;
      }

      const text = await response.text();
      applyImportedText(text, 'Konten URL kosong atau tidak ada kata yang valid.');
    } catch (err) {
      if (err && err.name === 'AbortError') {
        setStatus('Waktu pengambilan URL habis (timeout).', true);
      } else {
        setStatus('Gagal mengambil daftar kata dari URL.', true);
      }
    } finally {
      clearTimeout(timeoutId);
      importUrlBtn.disabled = false;
      importUrlBtn.textContent = 'Impor URL';
    }
  }

  pickFileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    fileInput.value = '';
    fileInput.click();
  });

  dropZone.addEventListener('click', () => {
    fileInput.value = '';
    fileInput.click();
  });

  fileInput.addEventListener('change', () => {
    if (fileInput.files && fileInput.files[0]) {
      handleFile(fileInput.files[0]);
    }
  });

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });

  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  });

  importUrlBtn.addEventListener('click', handleUrlImport);
  urlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleUrlImport();
    }
  });
});
