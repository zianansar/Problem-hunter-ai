// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

mod models;
mod services;

use crate::models::discovery::SearchResult;
use crate::models::problem::Problem;
use crate::services::llm_client::LLMClient;
use crate::services::scraper::ScraperService;

#[tauri::command]
async fn search_problems(query: String, platforms: Vec<String>) -> Result<SearchResult, String> {
    let scraper = ScraperService::new();
    scraper
        .search(&query, platforms)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn analyze_problem(
    text: String,
    source: String,
    provider: String,
) -> Result<Problem, String> {
    let client = LLMClient::new();
    client
        .analyze_content(&text, &source, &provider)
        .await
        .map_err(|e| e.to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_store::Builder::new().build())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_clipboard_manager::init())
        .invoke_handler(tauri::generate_handler![
            services::key_manager::save_api_key,
            services::key_manager::get_masked_api_key,
            services::key_manager::delete_api_key,
            search_problems,
            analyze_problem
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
