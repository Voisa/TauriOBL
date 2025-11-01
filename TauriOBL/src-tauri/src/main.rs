use std::time::Duration;
use tauri::Emitter;

#[tauri::command]
async fn set_alarm(delay_ms: u64, app: tauri::AppHandle) -> Result<(), String> {
    tokio::spawn(async move {
        tokio::time::sleep(Duration::from_millis(delay_ms)).await;
        let _ = app.emit("play_media", ());
    });
    Ok(())
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![set_alarm])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}