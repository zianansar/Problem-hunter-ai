use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct Problem {
    pub id: String,
    pub title: String,
    pub original_text: String,
    pub source_url: String,
    pub source_platform: String,
    pub automation_score: i32,
    pub skill_match: Vec<String>,
    pub suggested_approach: String,
}
