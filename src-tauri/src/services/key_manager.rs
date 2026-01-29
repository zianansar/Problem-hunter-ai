use keyring::Entry;
use tauri::command;

#[command]
pub fn save_api_key(service: String, key: String) -> Result<(), String> {
    let entry = Entry::new("problem-hunter-ai", &service).map_err(|e| e.to_string())?;
    entry.set_password(&key).map_err(|e| e.to_string())?;
    Ok(())
}

#[command]
pub fn get_masked_api_key(service: String) -> Result<String, String> {
    let entry = Entry::new("problem-hunter-ai", &service).map_err(|e| e.to_string())?;
    match entry.get_password() {
        Ok(pwd) => {
            if pwd.len() > 8 {
                let start = &pwd[0..3];
                Ok(format!("{}...{}", start, &pwd[pwd.len() - 4..]))
            } else {
                Ok("****".to_string())
            }
        }
        Err(_) => Ok("".to_string()), // Return empty if not found, distinct from error
    }
}

#[command]
pub fn delete_api_key(service: String) -> Result<(), String> {
    let entry = Entry::new("problem-hunter-ai", &service).map_err(|e| e.to_string())?;
    entry.delete_credential().map_err(|e| e.to_string())?;
    Ok(())
}

// Internal helper for other services
pub fn get_api_key_internal(service: &str) -> Result<String, String> {
    let entry = Entry::new("problem-hunter-ai", service).map_err(|e| e.to_string())?;
    entry.get_password().map_err(|e| e.to_string())
}
