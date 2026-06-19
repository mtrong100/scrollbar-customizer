/* ============================================
   Scrollbar Customizer — App Logic
   Author: trongsigmaprovip
   AI: Claude (Anthropic)
   ============================================ */

'use strict';

// ============================================
// i18n Translations
// ============================================
const TRANSLATIONS = {
  en: {
    appTitle: 'Scrollbar Customizer',
    controls: 'Controls',
    dimensions: 'Dimensions',
    scrollbarWidth: 'Scrollbar Width',
    thumbMinHeight: 'Thumb Min Height',
    borderRadius: 'Border Radius',
    trackRadius: 'Track Radius',
    thumbRadius: 'Thumb Radius',
    colors: 'Colors',
    trackColor: 'Track Color',
    thumbColor: 'Thumb Color',
    thumbHoverColor: 'Thumb Hover Color',
    thumbActiveColor: 'Thumb Active Color',
    trackOptions: 'Track Options',
    showTrack: 'Show Track',
    autoHide: 'Auto Hide on Idle',
    opacity: 'Opacity',
    trackOpacity: 'Track Opacity',
    thumbOpacity: 'Thumb Opacity',
    presets: 'Presets',
    presetDefault: 'Default',
    presetMinimal: 'Minimal',
    presetThick: 'Thick',
    presetRounded: 'Rounded',
    presetFlat: 'Flat',
    presetNeon: 'Neon',
    preview: 'Preview',
    previewText1: 'Scroll this area to see your custom scrollbar in action. The preview updates in real time as you adjust the settings.',
    previewText2: 'Customize width, colors, border radius, opacity, and more. Your settings are saved automatically in your browser.',
    previewText3: 'When you\'re happy with the result, copy the generated CSS code and paste it into your project.',
    previewText4: 'The CSS uses ::-webkit-scrollbar pseudo-elements which work in Chrome, Edge, Safari, and other WebKit-based browsers.',
    previewText5: 'Firefox uses the scrollbar-width and scrollbar-color properties, which are also included in the output.',
    previewText6: 'Keep scrolling to see the full length of the thumb and how it looks at different scroll positions.',
    previewText7: 'The auto-hide option will make the scrollbar fade out when you stop scrolling, for a cleaner look.',
    cssCode: 'CSS Code',
    copy: 'Copy',
    download: 'Download',
    copied: 'Copied to clipboard!',
    downloaded: 'File downloaded!',
    reset: 'Settings reset',
    madeBy: 'Made by',
    aiBy: 'AI:',
  },
  vi: {
    appTitle: 'Tùy Chỉnh Thanh Cuộn',
    controls: 'Điều Chỉnh',
    dimensions: 'Kích Thước',
    scrollbarWidth: 'Độ Rộng Thanh Cuộn',
    thumbMinHeight: 'Chiều Cao Tối Thiểu Thumb',
    borderRadius: 'Bo Góc',
    trackRadius: 'Bo Góc Track',
    thumbRadius: 'Bo Góc Thumb',
    colors: 'Màu Sắc',
    trackColor: 'Màu Track',
    thumbColor: 'Màu Thumb',
    thumbHoverColor: 'Màu Thumb (Hover)',
    thumbActiveColor: 'Màu Thumb (Active)',
    trackOptions: 'Tùy Chọn Track',
    showTrack: 'Hiển Thị Track',
    autoHide: 'Tự Ẩn Khi Không Cuộn',
    opacity: 'Độ Trong Suốt',
    trackOpacity: 'Độ Trong Suốt Track',
    thumbOpacity: 'Độ Trong Suốt Thumb',
    presets: 'Cài Đặt Sẵn',
    presetDefault: 'Mặc Định',
    presetMinimal: 'Tối Giản',
    presetThick: 'Dày',
    presetRounded: 'Bo Tròn',
    presetFlat: 'Phẳng',
    presetNeon: 'Neon',
    preview: 'Xem Trước',
    previewText1: 'Cuộn khu vực này để xem thanh cuộn tùy chỉnh của bạn. Bản xem trước cập nhật theo thời gian thực khi bạn thay đổi cài đặt.',
    previewText2: 'Tùy chỉnh độ rộng, màu sắc, bo góc, độ trong suốt và nhiều hơn nữa. Cài đặt của bạn được lưu tự động.',
    previewText3: 'Khi hài lòng với kết quả, hãy sao chép mã CSS được tạo ra và dán vào dự án của bạn.',
    previewText4: 'CSS sử dụng pseudo-element ::-webkit-scrollbar hoạt động trên Chrome, Edge, Safari và các trình duyệt WebKit khác.',
    previewText5: 'Firefox sử dụng các thuộc tính scrollbar-width và scrollbar-color, cũng được bao gồm trong đầu ra.',
    previewText6: 'Tiếp tục cuộn để xem toàn bộ chiều dài của thumb và cách nó hiển thị ở các vị trí cuộn khác nhau.',
    previewText7: 'Tùy chọn tự ẩn sẽ làm thanh cuộn mờ dần khi bạn dừng cuộn, mang lại giao diện gọn gàng hơn.',
    cssCode: 'Mã CSS',
    copy: 'Sao Chép',
    download: 'Tải Về',
    copied: 'Đã sao chép vào clipboard!',
    downloaded: 'Đã tải tệp về!',
    reset: 'Đã đặt lại cài đặt',
    madeBy: 'Tạo bởi',
    aiBy: 'AI:',
  }
};

// ============================================
// Presets
// ============================================
const PRESETS = {
  default: {
    scrollbarWidth: 8, thumbMinHeight: 40,
    trackRadius: 8, thumbRadius: 8,
    trackColor: '#f0f0f0', thumbColor: '#6750A4',
    thumbHoverColor: '#7965AF', thumbActiveColor: '#4F378B',
    showTrack: true, autoHide: false,
    trackOpacity: 100, thumbOpacity: 100,
  },
  minimal: {
    scrollbarWidth: 4, thumbMinHeight: 30,
    trackRadius: 2, thumbRadius: 2,
    trackColor: 'transparent', thumbColor: '#49454F',
    thumbHoverColor: '#625B71', thumbActiveColor: '#1D192B',
    showTrack: false, autoHide: true,
    trackOpacity: 0, thumbOpacity: 70,
  },
  thick: {
    scrollbarWidth: 16, thumbMinHeight: 50,
    trackRadius: 4, thumbRadius: 4,
    trackColor: '#e0f2f1', thumbColor: '#006A6A',
    thumbHoverColor: '#00897B', thumbActiveColor: '#004D40',
    showTrack: true, autoHide: false,
    trackOpacity: 100, thumbOpacity: 100,
  },
  rounded: {
    scrollbarWidth: 10, thumbMinHeight: 40,
    trackRadius: 20, thumbRadius: 20,
    trackColor: '#fce4ec', thumbColor: '#B5294E',
    thumbHoverColor: '#C2185B', thumbActiveColor: '#880E4F',
    showTrack: true, autoHide: false,
    trackOpacity: 100, thumbOpacity: 100,
  },
  flat: {
    scrollbarWidth: 6, thumbMinHeight: 30,
    trackRadius: 0, thumbRadius: 0,
    trackColor: '#f1f8e9', thumbColor: '#386A20',
    thumbHoverColor: '#558B2F', thumbActiveColor: '#1B5E20',
    showTrack: true, autoHide: false,
    trackOpacity: 100, thumbOpacity: 100,
  },
  neon: {
    scrollbarWidth: 8, thumbMinHeight: 40,
    trackRadius: 4, thumbRadius: 4,
    trackColor: '#0a0a1a', thumbColor: '#00B0FF',
    thumbHoverColor: '#29B6F6', thumbActiveColor: '#0288D1',
    showTrack: true, autoHide: false,
    trackOpacity: 100, thumbOpacity: 100,
  },
};

// ============================================
// App State
// ============================================
const STORAGE_KEY = 'scrollbar-customizer-v2';
let state = { ...PRESETS.default };
let currentLang = 'en';
let currentTheme = 'system';
let currentPreset = 'default';
let toastTimer = null;

// ============================================
// DOM Helpers
// ============================================
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

// ============================================
// Load / Save
// ============================================
function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      state = { ...PRESETS.default, ...data.state };
      currentLang = data.lang || 'en';
      currentTheme = data.theme || 'system';
      currentPreset = data.preset || 'default';
    }
  } catch (e) { /* ignore */ }
}

function saveSettings() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      state, lang: currentLang, theme: currentTheme, preset: currentPreset
    }));
  } catch (e) { /* ignore */ }
}

// ============================================
// Theme
// ============================================
function applyTheme(theme) {
  currentTheme = theme;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = theme === 'dark' || (theme === 'system' && prefersDark);
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  $('themeIcon').textContent = theme === 'dark' ? 'dark_mode' : theme === 'light' ? 'light_mode' : 'brightness_auto';
  saveSettings();
}

function cycleTheme() {
  const order = ['light', 'dark', 'system'];
  const idx = order.indexOf(currentTheme);
  applyTheme(order[(idx + 1) % 3]);
}

// ============================================
// Language
// ============================================
function applyLang(lang) {
  currentLang = lang;
  $('langBadge').textContent = lang === 'en' ? 'EN' : 'VI';
  $('appTitle').textContent = TRANSLATIONS[lang].appTitle;
  document.title = TRANSLATIONS[lang].appTitle;
  $$('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (TRANSLATIONS[lang][key]) el.textContent = TRANSLATIONS[lang][key];
  });
  saveSettings();
}

function toggleLang() {
  applyLang(currentLang === 'en' ? 'vi' : 'en');
}

// ============================================
// Range slider fill (CSS custom property --val)
// ============================================
function updateRangeFill(input) {
  const min = Number(input.min) || 0;
  const max = Number(input.max) || 100;
  const val = Number(input.value);
  const pct = ((val - min) / (max - min)) * 100;
  input.style.setProperty('--val', pct.toFixed(1) + '%');
}

function updateAllRangeFills() {
  $$('.range-input').forEach(updateRangeFill);
}

// ============================================
// Controls → State
// ============================================
function bindControls() {
  // Range inputs
  const ranges = [
    { id: 'scrollbarWidth', key: 'scrollbarWidth', unit: 'px', display: 'scrollbarWidthVal' },
    { id: 'thumbMinHeight', key: 'thumbMinHeight', unit: 'px', display: 'thumbMinHeightVal' },
    { id: 'trackRadius', key: 'trackRadius', unit: 'px', display: 'trackRadiusVal' },
    { id: 'thumbRadius', key: 'thumbRadius', unit: 'px', display: 'thumbRadiusVal' },
    { id: 'trackOpacity', key: 'trackOpacity', unit: '%', display: 'trackOpacityVal' },
    { id: 'thumbOpacity', key: 'thumbOpacity', unit: '%', display: 'thumbOpacityVal' },
  ];
  ranges.forEach(({ id, key, unit, display }) => {
    const input = $(id);
    input.addEventListener('input', () => {
      state[key] = Number(input.value);
      $(display).textContent = input.value + unit;
      updateRangeFill(input);
      markCustomPreset();
      update();
    });
  });

  // Color inputs
  const colors = [
    { color: 'trackColor', hex: 'trackColorHex', swatch: 'trackColorSwatch' },
    { color: 'thumbColor', hex: 'thumbColorHex', swatch: 'thumbColorSwatch' },
    { color: 'thumbHoverColor', hex: 'thumbHoverColorHex', swatch: 'thumbHoverColorSwatch' },
    { color: 'thumbActiveColor', hex: 'thumbActiveColorHex', swatch: 'thumbActiveColorSwatch' },
  ];
  colors.forEach(({ color, hex, swatch }) => {
    const colorEl = $(color);
    const hexEl = $(hex);
    const swatchEl = $(swatch);

    colorEl.addEventListener('input', () => {
      const val = colorEl.value;
      state[color] = val;
      hexEl.value = val;
      swatchEl.style.background = val;
      markCustomPreset();
      update();
    });

    hexEl.addEventListener('input', () => {
      const val = hexEl.value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(val)) {
        state[color] = val;
        colorEl.value = val;
        swatchEl.style.background = val;
        markCustomPreset();
        update();
      }
    });
    hexEl.addEventListener('blur', () => {
      if (!/^#[0-9a-fA-F]{6}$/.test(hexEl.value)) {
        hexEl.value = state[color];
      }
    });
  });

  // Toggles
  $('showTrack').addEventListener('change', () => {
    state.showTrack = $('showTrack').checked;
    markCustomPreset(); update();
  });
  $('autoHide').addEventListener('change', () => {
    state.autoHide = $('autoHide').checked;
    markCustomPreset(); update();
  });

  // Presets
  $$('.preset-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.preset;
      applyPreset(key);
    });
  });

  // Buttons
  $('themeToggle').addEventListener('click', cycleTheme);
  $('langToggle').addEventListener('click', toggleLang);
  $('resetBtn').addEventListener('click', resetToDefault);
  $('copyBtn').addEventListener('click', copyCSS);
  $('downloadBtn').addEventListener('click', downloadCSS);

  // Preview BG
  $$('.bg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.bg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const box = $('previewBox');
      box.className = 'preview-box';
      if (btn.dataset.bg !== 'light') box.classList.add('bg-' + btn.dataset.bg);
    });
  });

  // Scrolled header elevation
  window.addEventListener('scroll', () => {
    $('topBar').classList.toggle('elevated', window.scrollY > 10);
  }, { passive: true });

  // System theme watcher
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (currentTheme === 'system') applyTheme('system');
  });
}

function markCustomPreset() {
  currentPreset = '__custom__';
  $$('.preset-chip').forEach(b => b.classList.remove('active'));
}

// ============================================
// Apply Preset
// ============================================
function applyPreset(key) {
  if (!PRESETS[key]) return;
  currentPreset = key;
  state = { ...PRESETS[key] };
  syncControlsToState();
  $$('.preset-chip').forEach(b => b.classList.toggle('active', b.dataset.preset === key));
  update();
  saveSettings();
}

// ============================================
// Sync controls → current state values
// ============================================
function syncControlsToState() {
  $('scrollbarWidth').value = state.scrollbarWidth;
  $('scrollbarWidthVal').textContent = state.scrollbarWidth + 'px';
  $('thumbMinHeight').value = state.thumbMinHeight;
  $('thumbMinHeightVal').textContent = state.thumbMinHeight + 'px';
  $('trackRadius').value = state.trackRadius;
  $('trackRadiusVal').textContent = state.trackRadius + 'px';
  $('thumbRadius').value = state.thumbRadius;
  $('thumbRadiusVal').textContent = state.thumbRadius + 'px';
  $('trackOpacity').value = state.trackOpacity;
  $('trackOpacityVal').textContent = state.trackOpacity + '%';
  $('thumbOpacity').value = state.thumbOpacity;
  $('thumbOpacityVal').textContent = state.thumbOpacity + '%';

  const colorFields = [
    ['trackColor', 'trackColorHex', 'trackColorSwatch'],
    ['thumbColor', 'thumbColorHex', 'thumbColorSwatch'],
    ['thumbHoverColor', 'thumbHoverColorHex', 'thumbHoverColorSwatch'],
    ['thumbActiveColor', 'thumbActiveColorHex', 'thumbActiveColorSwatch'],
  ];
  colorFields.forEach(([key, hexId, swatchId]) => {
    const val = state[key] || '#000000';
    $(key).value = val;
    $(hexId).value = val;
    $(swatchId).style.background = val;
  });

  $('showTrack').checked = state.showTrack;
  $('autoHide').checked = state.autoHide;
  updateAllRangeFills();
}

// ============================================
// Generate CSS
// ============================================
function hexToRgba(hex, opacity) {
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
  const r = parseInt(hex.slice(0,2),16);
  const g = parseInt(hex.slice(2,4),16);
  const b = parseInt(hex.slice(4,6),16);
  if (opacity >= 100) return `#${hex.toUpperCase()}`;
  return `rgba(${r}, ${g}, ${b}, ${(opacity/100).toFixed(2)})`;
}

function generateCSS() {
  const {
    scrollbarWidth, thumbMinHeight,
    trackRadius, thumbRadius,
    trackColor, thumbColor, thumbHoverColor, thumbActiveColor,
    showTrack, autoHide, trackOpacity, thumbOpacity
  } = state;

  const trackColorFinal = showTrack ? hexToRgba(trackColor, trackOpacity) : 'transparent';
  const thumbColorFinal = hexToRgba(thumbColor, thumbOpacity);
  const thumbHoverFinal = hexToRgba(thumbHoverColor, thumbOpacity);
  const thumbActiveFinal = hexToRgba(thumbActiveColor, thumbOpacity);

  // Firefox: approximate thumb color
  const ffThumbColor = thumbColorFinal;
  const ffTrackColor = showTrack ? trackColorFinal : 'transparent';

  let css = `/* Scrollbar Customizer — Generated CSS */\n`;
  css += `/* https://scrollbar.customizer.app */\n\n`;

  // Firefox
  css += `/* Firefox */\n`;
  css += `.custom-scrollbar {\n`;
  css += `  scrollbar-width: ${scrollbarWidth <= 6 ? 'thin' : 'auto'};\n`;
  css += `  scrollbar-color: ${ffThumbColor} ${ffTrackColor};\n`;
  css += `}\n\n`;

  // WebKit
  css += `/* Chrome, Edge, Safari */\n`;
  css += `.custom-scrollbar::-webkit-scrollbar {\n`;
  css += `  width: ${scrollbarWidth}px;\n`;
  css += `  height: ${scrollbarWidth}px;\n`;
  css += `}\n\n`;

  css += `.custom-scrollbar::-webkit-scrollbar-track {\n`;
  css += `  background: ${trackColorFinal};\n`;
  css += `  border-radius: ${trackRadius}px;\n`;
  css += `}\n\n`;

  css += `.custom-scrollbar::-webkit-scrollbar-thumb {\n`;
  css += `  background: ${thumbColorFinal};\n`;
  css += `  border-radius: ${thumbRadius}px;\n`;
  css += `  min-height: ${thumbMinHeight}px;\n`;
  if (autoHide) css += `  transition: opacity 0.3s ease;\n`;
  css += `}\n\n`;

  css += `.custom-scrollbar::-webkit-scrollbar-thumb:hover {\n`;
  css += `  background: ${thumbHoverFinal};\n`;
  css += `}\n\n`;

  css += `.custom-scrollbar::-webkit-scrollbar-thumb:active {\n`;
  css += `  background: ${thumbActiveFinal};\n`;
  css += `}\n`;

  if (autoHide) {
    css += `\n/* Auto-hide (JS required for full effect) */\n`;
    css += `.custom-scrollbar::-webkit-scrollbar-thumb {\n`;
    css += `  opacity: 0;\n`;
    css += `}\n`;
    css += `.custom-scrollbar:hover::-webkit-scrollbar-thumb {\n`;
    css += `  opacity: 1;\n`;
    css += `}\n`;
  }

  return css;
}

// ============================================
// Syntax Highlight
// ============================================
function highlight(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, m => `<span class="token-comment">${esc(m)}</span>`)
    .replace(/([.#]?[\w-]+(?:\s+[\w:-]+)*)(?=\s*\{)/g, m => `<span class="token-selector">${esc(m)}</span>`)
    .replace(/([\w-]+)(?=\s*:)/g, m => `<span class="token-property">${esc(m)}</span>`)
    .replace(/(:\s*)(#[0-9a-fA-F]{3,8})/g, (_, p, v) => `${p}<span class="token-hex">${esc(v)}</span>`)
    .replace(/(:\s*)(rgba?\([^)]+\))/g, (_, p, v) => `${p}<span class="token-hex">${esc(v)}</span>`)
    .replace(/(\d+)(px|em|rem|%)/g, (_, n, u) => `<span class="token-value">${n}</span><span class="token-unit">${u}</span>`)
    .replace(/([{}])/g, m => `<span class="token-punct">${m}</span>`);
}
function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

// ============================================
// Update Preview + Code
// ============================================
function update() {
  const {
    scrollbarWidth, thumbMinHeight,
    trackRadius, thumbRadius,
    trackColor, thumbColor, thumbHoverColor, thumbActiveColor,
    showTrack, autoHide, trackOpacity, thumbOpacity
  } = state;

  const trackFinal = showTrack ? hexToRgba(trackColor, trackOpacity) : 'transparent';
  const thumbFinal = hexToRgba(thumbColor, thumbOpacity);
  const hoverFinal = hexToRgba(thumbHoverColor, thumbOpacity);
  const activeFinal = hexToRgba(thumbActiveColor, thumbOpacity);

  $('previewStyle').textContent = `
    .custom-scrollbar { scrollbar-width: ${scrollbarWidth <= 6 ? 'thin' : 'auto'}; scrollbar-color: ${thumbFinal} ${trackFinal}; }
    .custom-scrollbar::-webkit-scrollbar { width: ${scrollbarWidth}px; height: ${scrollbarWidth}px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: ${trackFinal}; border-radius: ${trackRadius}px; }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: ${thumbFinal};
      border-radius: ${thumbRadius}px;
      min-height: ${thumbMinHeight}px;
      ${autoHide ? 'opacity: 0; transition: opacity 0.3s ease;' : ''}
    }
    .custom-scrollbar:hover::-webkit-scrollbar-thumb { ${autoHide ? 'opacity: 1;' : ''} }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: ${hoverFinal}; }
    .custom-scrollbar::-webkit-scrollbar-thumb:active { background: ${activeFinal}; }
  `;

  const css = generateCSS();
  $('cssCode').innerHTML = highlight(css);
  saveSettings();
}

// ============================================
// Copy / Download
// ============================================
function copyCSS() {
  const css = generateCSS();
  navigator.clipboard.writeText(css).then(() => {
    showToast(TRANSLATIONS[currentLang].copied, 'check_circle');
  }).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = css; document.body.appendChild(ta);
    ta.select(); document.execCommand('copy'); ta.remove();
    showToast(TRANSLATIONS[currentLang].copied, 'check_circle');
  });
}

function downloadCSS() {
  const css = generateCSS();
  const blob = new Blob([css], { type: 'text/css' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'custom-scrollbar.css';
  a.click(); URL.revokeObjectURL(url);
  showToast(TRANSLATIONS[currentLang].downloaded, 'download');
}

// ============================================
// Reset
// ============================================
function resetToDefault() {
  applyPreset('default');
  showToast(TRANSLATIONS[currentLang].reset, 'restart_alt');
}

// ============================================
// Toast
// ============================================
function showToast(msg, icon = 'check_circle') {
  const toast = $('toast');
  $('toastMsg').textContent = msg;
  $('toastIcon').textContent = icon;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ============================================
// PWA
// ============================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

// ============================================
// Init
// ============================================
function init() {
  loadSettings();

  // Apply theme & lang immediately
  applyTheme(currentTheme);
  applyLang(currentLang);

  // Sync controls
  syncControlsToState();

  // Sync preset chips
  $$('.preset-chip').forEach(b => b.classList.toggle('active', b.dataset.preset === currentPreset));

  bindControls();
  updateAllRangeFills();
  update();

  // Show skeleton briefly then reveal
  setTimeout(() => {
    $('skeletonOverlay').style.display = 'none';
    const body = $('controlsBody');
    body.style.transition = 'opacity 0.4s ease';
    body.style.opacity = '1';
  }, 900);

  // Hide splash, show app
  setTimeout(() => {
    $('splash').classList.add('hidden');
    const app = $('app');
    app.classList.remove('hidden');
    requestAnimationFrame(() => { app.style.opacity = '1'; });
  }, 1300);
}

document.addEventListener('DOMContentLoaded', init);
