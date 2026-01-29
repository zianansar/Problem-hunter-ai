use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct RawContent {
    pub source: String, // "reddit", "linkedin", "twitter"
    pub original_text: String,
    pub author_id: Option<String>,
    pub url: Option<String>,
    pub timestamp: String,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct SearchResult {
    pub query: String,
    pub contents: Vec<RawContent>,
}
