# Praja.AI - Dataset & Data Description

## 1. Data Strategy Overview

Since Praja.AI is designed as an **Expert System** (Rule-Based AI) rather than a Machine Learning model requiring training, our "data" strategy focuses on two key areas:
1.  **Expert Knowledge Base:** Curated domain knowledge encoded into algorithms.
2.  **Synthetic Test Data:** Generated grievance scenarios for system validation and demonstration.

---

## 2. Dataset Details

### A. Expert Knowledge Base (The "Model Logic")
Instead of massive labeled datasets, we utilized **Curated Domain Knowledge** derived from civic governance research.

*   **Source:** Manually collected and verified from analysis of common citizen complaints and municipal governance frameworks.
*   **Structure:**
    *   **Category Dictionaries:** 10+ categories (Water, Road, Electricity, etc.) mapped to 50+ specific keywords each (e.g., "pothole", "leakage", "transformer").
    *   **Priority Rules:** Weighted scoring logic based on urgency keywords (weight 3x), duration (2x), and system failure indicators (4x).
    *   **Impact Metrics:** Population estimation tables based on infrastructure type (e.g., Highway = 5000 people, Local Road = 500 people).

### B. Synthetic Validation Dataset
To test and demonstrate the system, we generated a comprehensive synthetic dataset.

*   **Type:** Synthetic / Mock Data
*   **Size:** ~50 representative grievance scenarios
*   **Format:** JSON objects and raw text strings
*   **Content:**
    *   **Varied Channels:** Voice transcripts, formal text complaints, social media posts.
    *   **Edge Cases:** Ambiguous complaints, multi-issue reports, emotional/urgent language.
    *   **Language Pattern:** Indian English context (e.g., "current went off", "water tanker needed").
*   **Usage:** Used to verify the accuracy of the rule-based engine and demo the UI.

**Example Data Entry:**
```json
{
  "id": "mock_001",
  "content": "Water supply has been cut off in Thangmeiband for 3 days. We are buying private tankers.",
  "expected_category": "Water Supply",
  "expected_priority": "CRITICAL",
  "source": "social_media_simulation"
}
```

---

## 3. Data Preprocessing & Handling

The system employs a rigorous preprocessing pipeline to convert unstructured citizen inputs into structured actionable data.

### Step 1: Input Normalization
*   **Text Cleaning:** All inputs (voice transcripts, text) are converted to lowercase.
*   **Noise Removal:** Special characters and extra whitespace are removed to ensure consistent matching.
*   **Voice-to-Text:** Use of Web Speech API to convert audio to raw text strings in real-time.

### Step 2: Feature Extraction (The "AI" Process)
*   **Tokenization:** Splitting text into analyzable words and phrases.
*   **Keyword Matching:** Scanning tokens against the *Expert Knowledge Base* dictionaries.
*   **Context Scoring:** Algorithms calculate a "Priority Score" by aggregating weights of detected features (Urgency keywords + Duration indicators + Severity).

### Step 3: Structuring
The final output is essentially "Handling" unstructred text and converting it into a structured JSON schema:
1.  **Categorization:** Assigns the category with the highest keyword match confidence.
2.  **Impact Estimation:** Lookups against the infrastructure impact tables.
3.  **Storage:** Data is structured into the `Grievance` interface (TypeScript) and stored in the database (Supabase/PostgreSQL) with geolocation points.

---

## 4. Privacy & Ethics
*   **No PII Training:** Since no read-world patient/citizen data was used to "train" a model (it is rule-based), there are zero privacy risks regarding training data leakage.
*   **Synthetic Only:** All numbers, names, and scenarios in the demo are entirely fictitious.
