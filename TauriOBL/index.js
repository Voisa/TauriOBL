// ---------- импорт из модуля ----------
import { setMediaSource, getMediaSource, playNow } from './alarm.js';

// ---------- глобальные объекты Tauri ----------
const { convertFileSrc } = window.__TAURI__.fs;

// ---------- элементы ----------
const fileInput = document.getElementById('mediaFile');
const urlInput  = document.getElementById('mediaUrl');
const urlBtn    = document.getElementById('urlBtn');
const status    = document.getElementById('status');

// ----------- выбор файла -------------
fileInput.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const src = await convertFileSrc(file.path);
  setMediaSource(src);
  status.innerText = `Файл: ${file.name}`;
  playNow();                    // ➜ сразу проигрываем
});

// ----------- ввод URL -------------
urlBtn.addEventListener('click', () => {
  const url = urlInput.value.trim();
  if (!url) return;
  setMediaSource(url);
  status.innerText = 'URL установлен';
  playNow();                    // ➜ сразу проигрываем
});