const { invoke } = window.__TAURI__.tauri;
const { notify } = window.__TAURI__.notification;

async function setAlarm() {
    const timeInput = document.getElementById("alarmTime").value;
    if (!timeInput) {
        document.getElementById("status").innerText = "Please select a time!";
        return;
    }

    const [hours, minutes] = timeInput.split(":");
    const now = new Date();
    const alarmTime = new Date();
    alarmTime.setHours(hours, minutes, 0, 0);

    // Если время уже прошло, устанавливаем на завтра
    if (alarmTime < now) {
        alarmTime.setDate(alarmTime.getDate() + 1);
    }

    const delayMs = alarmTime - now;
    document.getElementById("status").innerText = `Alarm set for ${timeInput}`;

    // Вызываем Rust-функцию для ожидания и показа уведомления
    await invoke("set_alarm", { delayMs });
}

window.setAlarm = setAlarm;