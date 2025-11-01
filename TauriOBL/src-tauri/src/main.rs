use tauri::AppHandle;
use tauri_plugin_notification::NotificationExt; // Убедись, что импорт активен

#[tauri::command]
async fn set_alarm(delay_ms: u64, app_handle: AppHandle) {
    tokio::time::sleep(std::time::Duration::from_millis(delay_ms)).await;
    app_handle
        .notification() // Возвращает Notification<R>
        .builder() // Начинает построение уведомления
        .title("Alarm!")
        .body("Time to wake up!")
        .show()
        .unwrap();
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_notification::init())
        .invoke_handler(tauri::generate_handler![set_alarm])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}