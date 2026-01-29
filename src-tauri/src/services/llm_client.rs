use crate::models::problem::Problem;
use crate::services::key_manager::get_api_key_internal;
use crate::services::key_manager::get_masked_api_key; // We need internal access, not masked.
use reqwest::Client;
use serde_json::json;
use std::error::Error;
use uuid::Uuid;

pub struct LLMClient {
    client: Client,
}

impl LLMClient {
    pub fn new() -> Self {
        Self {
            client: Client::new(),
        }
    }

    pub async fn analyze_content(
        &self,
        text: &str,
        source: &str,
        provider: &str,
    ) -> Result<Problem, Box<dyn Error>> {
        // Retrieve API Key
        // Note: In a real app we would pass the specific service name based on provider
        // For now, assume "groq" or "openai" is the service name used in settings
        let api_key =
            get_api_key_internal(provider).map_err(|e| format!("Failed to get API key: {}", e))?;

        if api_key.is_empty() {
            return Err("API Key not found".into());
        }

        // Mock LLM Call for now to ensure wiring works without burning tokens or needing real key
        // In a real implementation, we would build the request here:
        /*
        let res = self.client.post("https://api.groq.com/openai/v1/chat/completions")
            .header("Authorization", format!("Bearer {}", api_key))
            .json(&json!({
                "model": "llama3-70b-8192",
                "messages": [{
                    "role": "user",
                    "content": format!("Analyze this problem: {}", text)
                }]
            }))
            .send()
            .await?;
        */

        // Mock Response
        Ok(Problem {
            id: Uuid::new_v4().to_string(),
            title: format!("Automating {} Workflow", source),
            original_text: text.to_string(),
            source_url: "https://example.com".to_string(),
            source_platform: source.to_string(),
            automation_score: 85,
            skill_match: vec!["API Integration".to_string(), "Data Processing".to_string()],
            suggested_approach: "Use n8n to poll the API and process data via LLM.".to_string(),
        })
    }
}
