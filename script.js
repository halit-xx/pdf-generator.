// ========================================
// Elements
// ========================================
const elements = {
  themeToggle: document.getElementById('themeToggle'),
  uploadBtn: document.getElementById('uploadBtn'),
  fileInput: document.getElementById('fileInput'),
  downloadBtn: document.getElementById('downloadBtn'),
  textEditor: document.getElementById('textEditor'),

  docTitle: document.getElementById('docTitle'),
  fontFamily: document.getElementById('fontFamily'),
  fontSize: document.getElementById('fontSize'),
  fontSizeValue: document.getElementById('fontSizeValue'),
  fontColor: document.getElementById('fontColor'),
  fontColorText: document.getElementById('fontColorText'),
  textDirection: document.getElementById('textDirection'),

  marginTop: document.getElementById('marginTop'),
  marginBottom: document.getElementById('marginBottom'),
  marginLeft: document.getElementById('marginLeft'),
  marginRight: document.getElementById('marginRight'),

  pageNumbers: document.getElementById('pageNumbers'),

  bgColor: document.getElementById('bgColor'),
  bgColorText: document.getElementById('bgColorText'),
  bgImageInput: document.getElementById('bgImageInput'),
  uploadBgImageBtn: document.getElementById('uploadBgImageBtn'),
  removeBgImageBtn: document.getElementById('removeBgImageBtn'),
  bgImageBtnText: document.getElementById('bgImageBtnText'),

  toast: document.getElementById('toast'),
  toastTitle: document.getElementById('toastTitle'),
  toastDescription: document.getElementById('toastDescription')
};

// ========================================
// State
// ========================================
let darkMode = false;

let settings = {
  title: '',
  fontFamily: 'helvetica',
  fontSize: 16,
  fontColor: '#000000',
  textDirection: 'rtl',

  marginTop: 20,
  marginBottom: 20,
  marginLeft: 20,
  marginRight: 20,

  pageNumbers: true,

  backgroundColor: '#ffffff',
  backgroundImage: null
};

// ========================================
// Initialization
// ========================================
function init() {
  loadSettings();
  attachEventListeners();
  applySettings();
}

// ========================================
// Local Storage
// ========================================
function loadSettings() {
  const savedSettings = localStorage.getItem('pdfEditorSettings');
  const savedDarkMode = localStorage.getItem('pdfEditorDarkMode');

  if (savedSettings) {
    settings = { ...settings, ...JSON.parse(savedSettings) };
    updateUIFromSettings();
  }

  if (savedDarkMode) {
    darkMode = JSON.parse(savedDarkMode);
    if (darkMode) document.body.classList.add('dark-mode');
  }
}

function saveSettings() {
  localStorage.setItem('pdfEditorSettings', JSON.stringify(settings));
}

function saveDarkMode() {
  localStorage.setItem('pdfEditorDarkMode', JSON.stringify(darkMode));
}

function updateUIFromSettings() {
  elements.docTitle.value = settings.title;
  elements.fontFamily.value = settings.fontFamily;
  elements.fontSize.value = settings.fontSize;
  elements.fontSizeValue.textContent = settings.fontSize + 'px';
  elements.fontColor.value = settings.fontColor;
  elements.fontColorText.value = settings.fontColor;
  elements.textDirection.value = settings.textDirection;

  elements.marginTop.value = settings.marginTop;
  elements.marginBottom.value = settings.marginBottom;
  elements.marginLeft.value = settings.marginLeft;
  elements.marginRight.value = settings.marginRight;

  if (elements.pageNumbers) {
    elements.pageNumbers.checked = settings.pageNumbers;
  }

  elements.bgColor.value = settings.backgroundColor;
  elements.bgColorText.value = settings.backgroundColor;

  if (settings.backgroundImage) {
    elements.bgImageBtnText.textContent = 'تغيير الصورة';
    elements.removeBgImageBtn.style.display = 'block';
  }
}

// ========================================
// Event Listeners
// ========================================
function attachEventListeners() {
  elements.themeToggle?.addEventListener('click', toggleDarkMode);

  elements.uploadBtn.addEventListener('click', () => elements.fileInput.click());
  elements.fileInput.addEventListener('change', handleFileUpload);

  elements.downloadBtn.addEventListener('click', generatePDF);

  elements.docTitle.addEventListener('input', e => {
    settings.title = e.target.value;
    saveSettings();
  });

  elements.fontFamily.addEventListener('change', e => {
    settings.fontFamily = e.target.value;
    applySettings();
    saveSettings();
  });

  elements.fontSize.addEventListener('input', e => {
    settings.fontSize = parseInt(e.target.value);
    elements.fontSizeValue.textContent = settings.fontSize + 'px';
    applySettings();
    saveSettings();
  });

  elements.fontColor.addEventListener('input', e => {
    settings.fontColor = e.target.value;
    elements.fontColorText.value = e.target.value;
    applySettings();
    saveSettings();
  });

  elements.fontColorText.addEventListener('input', e => {
    if (/^#[0-9A-F]{6}$/i.test(e.target.value)) {
      settings.fontColor = e.target.value;
      elements.fontColor.value = e.target.value;
      applySettings();
      saveSettings();
    }
  });

  elements.textDirection.addEventListener('change', e => {
    settings.textDirection = e.target.value;
    applySettings();
    saveSettings();
  });

  elements.marginTop.addEventListener('input', e => {
    settings.marginTop = parseInt(e.target.value);
    saveSettings();
  });

  elements.marginBottom.addEventListener('input', e => {
    settings.marginBottom = parseInt(e.target.value);
    saveSettings();
  });

  elements.marginLeft.addEventListener('input', e => {
    settings.marginLeft = parseInt(e.target.value);
    saveSettings();
  });

  elements.marginRight.addEventListener('input', e => {
    settings.marginRight = parseInt(e.target.value);
    saveSettings();
  });

  elements.pageNumbers?.addEventListener('change', e => {
    settings.pageNumbers = e.target.checked;
    saveSettings();
  });

  elements.bgColor.addEventListener('input', e => {
    settings.backgroundColor = e.target.value;
    elements.bgColorText.value = e.target.value;
    settings.backgroundImage = null;
    elements.bgImageBtnText.textContent = 'رفع صورة';
    elements.removeBgImageBtn.style.display = 'none';
    saveSettings();
  });

  elements.bgColorText.addEventListener('input', e => {
    if (/^#[0-9A-F]{6}$/i.test(e.target.value)) {
      settings.backgroundColor = e.target.value;
      elements.bgColor.value = e.target.value;
      settings.backgroundImage = null;
      elements.bgImageBtnText.textContent = 'رفع صورة';
      elements.removeBgImageBtn.style.display = 'none';
      saveSettings();
    }
  });

  elements.uploadBgImageBtn.addEventListener('click', () =>
    elements.bgImageInput.click()
  );

  elements.bgImageInput.addEventListener('change', handleImageUpload);
  elements.removeBgImageBtn.addEventListener('click', removeBackgroundImage);
}

// ========================================
// Theme
// ========================================
function toggleDarkMode() {
  darkMode = !darkMode;
  document.body.classList.toggle('dark-mode');
  saveDarkMode();
}

// ========================================
// Apply Settings
// ========================================
function applySettings() {
  elements.textEditor.style.fontFamily = settings.fontFamily;
  elements.textEditor.style.fontSize = settings.fontSize + 'px';
  elements.textEditor.style.color = settings.fontColor;
  elements.textEditor.style.direction = settings.textDirection;
  elements.textEditor.style.backgroundColor = settings.backgroundColor;

  if (settings.backgroundImage) {
    elements.textEditor.style.backgroundImage = `url(${settings.backgroundImage})`;
    elements.textEditor.style.backgroundSize = 'cover';
  } else {
    elements.textEditor.style.backgroundImage = 'none';
  }
}

// ========================================
// Helpers
// ========================================
function hexToRgb(hex) {
  const res = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return res
    ? { r: parseInt(res[1], 16), g: parseInt(res[2], 16), b: parseInt(res[3], 16) }
    : { r: 0, g: 0, b: 0 };
}

function showToast(title, description, type = 'success') {
  if (!elements.toast) return;
  elements.toastTitle.textContent = title;
  elements.toastDescription.textContent = description;
  elements.toast.classList.toggle('error', type === 'error');
  elements.toast.classList.add('show');
  setTimeout(() => elements.toast.classList.remove('show'), 3000);
}

// ========================================
// Init
// ========================================
document.addEventListener('DOMContentLoaded', init);
