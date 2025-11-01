use tauri::{AppHandle, Manager};

#[tauri::command]
async fn play_media(app_handle: AppHandle) -> Result<(), String> {
    let app_dir = app_handle.path().app_local_data_dir().map_err(|e| e.to_string())?;
    // Логика воспроизведения медиа
    app_handle.emit("play_media", "media_source").map_err(|e| e.to_string())?;
    Ok(())
}