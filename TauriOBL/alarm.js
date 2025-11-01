import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';

// ---------- элементы ----------
const alarmBtn  = document.getElementById('alarmBtn');
const alarmTime = document.getElementById('alarmTime');
const status    = document.getElementById('status');
const audioEl   = document.getElementById('audioPlayer');
const videoEl   = document.getElementById('videoPlayer');
const container = document.getElementById('mediaContainer');

let currentMediaSource = '';
let alarmTimeoutId     = null;

// ========== ПУБЛИЧНЫЕ ФУНКЦИИ ==========
export function setMediaSource(src) {
  currentMediaSource = src;
}
export function getMediaSource() {
  return currentMediaSource;
}

// моментальное проигрывание
export function playNow() {
  const src = currentMediaSource;
  if (!src) {
    status.innerText = '❗ Медиа не выбрано!';
    return;
  }
  audioEl.style.display = 'none';
  videoEl.style.display = 'none';
  container.innerHTML   = '';

  if (src.endsWith('.mp3') || src.endsWith('.wav')) {
    audioEl.src = src;
    audioEl.style.display = 'block';
    audioEl.play();
  } else if (src.includes('youtube.com')) {
    const id = src.match(/(?:v=|\/v\/|\.be\/)([^&?#]{11})/)?.[1];
    if (id) {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1`;
      iframe.width = 400;
      iframe.height = 300;
      iframe.allow = 'autoplay';
      container.appendChild(iframe);
    }
  } else {
    videoEl.src = src;
    videoEl.style.display = 'block';
    videoEl.play();
  }
  status.innerText = '▶️ Проигрывается...';
}

// ========== УСТАНОВКА БУДИЛЬНИКА ==========
async function setAlarm() {
  const timeVal = alarmTime.value;
  if (!timeVal) {
    status.innerText = '⏰ Выберите время!';
    return;
  }

  if (alarmTimeoutId) clearTimeout(alarmTimeoutId);

  const [h, m] = timeVal.split(':').map(Number);
  const now = new Date();
  const alarm = new Date();
  alarm.setHours(h, m, 0, 0);
  if (alarm <= now) alarm.setDate(alarm.getDate() + 1);

  const delayMs = alarm - now;
  const minutes = Math.floor(delayMs / 60000);
  status.innerText = `⏳ Будильник на ${timeVal} (${minutes} мин)`;

  await invoke('set_alarm', { delayMs });
}

// ========== СЛУШАЕМ СОБЫТИЕ ОТ RUST ==========
listen('play_media', () => {
  playNow();          // просто проигрываем
  status.innerText = '🔔 Будильник сработал!';
});

// ========== ОБРАБОТЧИК КНОПКИ ==========
alarmBtn.addEventListener('click', setAlarm);