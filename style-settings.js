document.addEventListener('DOMContentLoaded', () => {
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

  const stylePreview = document.getElementById('stylePreview');
  const statusDiv = document.getElementById('status');

  const {
    DEFAULT_TEXT_COLOR,
    DEFAULT_BG_COLOR,
    DEFAULT_FONT_SIZE,
    DEFAULT_BG_PADDING,
    STYLE_STORAGE_KEYS,
    clampNumber,
    toHexColor,
    isValidCssColor,
    applyPreviewStyles
  } = window.SensorStyleHelpers;

  let currentCensorStyle = 'full';
  let statusTimer = null;
  let autoSaveTimer = null;

  function showStatus(message) {
    statusDiv.textContent = message;
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      statusDiv.textContent = '';
    }, 2500);
  }

  function getValidatedColor(inputEl, fallbackHex) {
    const raw = inputEl.value.trim();
    return isValidCssColor(raw) ? raw : fallbackHex;
  }

  function collectStyleSettings() {
    const textColorValue = getValidatedColor(textColorInput, textColorPicker.value);
    const bgColorValue = getValidatedColor(bgColorInput, bgColorPicker.value);
    const fontSize = clampNumber(fontSizeInput.value, 8, 100, DEFAULT_FONT_SIZE);
    const bgPadding = clampNumber(bgPaddingInput.value, 0, 50, DEFAULT_BG_PADDING);
    const transparency = clampNumber(bgTransparencyRange.value, 0, 100, 0);

    return {
      censorBold: censorBoldCheckbox.checked,
      censorItalic: censorItalicCheckbox.checked,
      censorFontSizeEnabled: fontSizeEnabledCheckbox.checked,
      censorFontSize: fontSize,
      censorColor: textColorEnabledCheckbox.checked ? textColorValue : 'default',
      censorTextColorValue: textColorValue,
      censorBgEnabled: bgColorEnabledCheckbox.checked,
      censorBgColor: bgColorValue,
      censorBgTransparency: transparency,
      censorBgPadding: bgPadding
    };
  }

  function updatePreview() {
    const state = collectStyleSettings();
    bgTransparencyValue.textContent = `${state.censorBgTransparency}%`;
    applyPreviewStyles(stylePreview, state, { censorStyle: currentCensorStyle });
  }

  function saveStyleSettings(message = 'Style tersimpan otomatis & diterapkan!') {
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
      autoSaveTimer = null;
    }
    const settings = collectStyleSettings();
    chrome.storage.local.set(settings, () => {
      showStatus(message);
    });
  }

  function scheduleAutoSave(delay = 120) {
    if (autoSaveTimer) clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(() => {
      saveStyleSettings();
    }, delay);
  }

  function bindColorControls({ enabledCheckbox, pickerEl, textInputEl, defaultHex }) {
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
        if (hex) pickerEl.value = hex;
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
      saveStyleSettings();
    });
  }

  chrome.storage.local.get([...STYLE_STORAGE_KEYS, 'censorStyle'], (result) => {
    currentCensorStyle = result.censorStyle || 'full';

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
    if (textHex) textColorPicker.value = textHex;

    const savedBgColor = result.censorBgColor || DEFAULT_BG_COLOR;
    bgColorEnabledCheckbox.checked = Boolean(result.censorBgEnabled);
    bgColorInput.value = savedBgColor;
    const bgHex = toHexColor(savedBgColor);
    if (bgHex) bgColorPicker.value = bgHex;

    bgTransparencyRange.value = String(
      clampNumber(result.censorBgTransparency, 0, 100, 0)
    );
    bgPaddingInput.value = String(
      clampNumber(result.censorBgPadding, 0, 50, DEFAULT_BG_PADDING)
    );

    updatePreview();
  });

  censorBoldCheckbox.addEventListener('change', () => {
    updatePreview();
    saveStyleSettings();
  });

  censorItalicCheckbox.addEventListener('change', () => {
    updatePreview();
    saveStyleSettings();
  });

  fontSizeEnabledCheckbox.addEventListener('change', () => {
    updatePreview();
    saveStyleSettings();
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

  if (chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== 'local') return;
      if (changes.censorStyle) {
        currentCensorStyle = changes.censorStyle.newValue || 'full';
        updatePreview();
      }
    });
  }

  window.addEventListener('pagehide', () => {
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
      autoSaveTimer = null;
      chrome.storage.local.set(collectStyleSettings());
    }
  });
});
