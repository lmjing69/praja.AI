import matplotlib.pyplot as plt
import streamlit as st
import pandas as pd
from transformers import pipeline

# Load AI models
sentiment_model = pipeline("sentiment-analysis")
classifier = pipeline(
    "zero-shot-classification",
    model="facebook/bart-large-mnli"
)

CATEGORIES = [
    "Water Supply",
    "Electricity",
    "Road & Infrastructure",
    "Healthcare",
    "Law and Order",
    "Corruption",
    "Sanitation",
    "Education"
]
# Demo aggregated grievance data (simulated)
data = {
    "Category": [
        "Water Supply", "Electricity", "Road & Infrastructure",
        "Healthcare", "Law and Order", "Sanitation", "Education"
    ],
    "Count": [32, 21, 18, 27, 12, 14, 9]
}

df = pd.DataFrame(data)

priority_data = {
    "Priority": ["Critical", "Medium", "Low"],
    "Count": [17, 64, 47]
}

priority_df = pd.DataFrame(priority_data)


st.set_page_config(page_title="Praja.AI", layout="wide")

st.title("🧠 Praja.AI — Citizen Grievance Intelligence Platform")
st.caption("AI-powered analysis, prioritization & governance insights")

tab1, tab2 = st.tabs(["📥 Citizen Grievance", "📊 Admin View"])

with tab1:
    grievance = st.text_area("📝 Enter Citizen Grievance")

    if st.button("Analyze Grievance"):
        if grievance.strip() == "":
            st.warning("Please enter a grievance")
        else:
            sentiment = sentiment_model(grievance)[0]
            category = classifier(grievance, CATEGORIES)

            score = sentiment["score"]
            label = sentiment["label"]

            if label == "NEGATIVE" and score > 0.85:
                priority = "🚨 CRITICAL"
            elif label == "NEGATIVE":
                priority = "⚠️ MEDIUM"
            else:
                priority = "🟢 LOW"

            st.subheader("📊 AI Analysis Result")

            col1, col2, col3 = st.columns(3)
            col1.metric("Category", category["labels"][0])
            col2.metric("Sentiment", label)
            col3.metric("Priority", priority)

with tab2:
    st.subheader("🏛️ Government Admin Dashboard")
    st.caption("Aggregated grievance intelligence for decision-makers")

    col1, col2, col3 = st.columns(3)
    col1.metric("Total Grievances Today", "128")
    col2.metric("Critical Issues", "17")
    col3.metric("Avg Resolution Time", "36 hrs")

    st.divider()

    st.subheader("📊 Grievances by Category")
    st.bar_chart(df.set_index("Category"))

    st.divider()

    st.subheader("🚨 Priority Distribution")

    fig, ax = plt.subplots()
    ax.pie(
        priority_df["Count"],
        labels=priority_df["Priority"],
        autopct="%1.1f%%",
        startangle=90
    )
    ax.axis("equal")

    st.pyplot(fig)

    st.divider()

    st.success(
        "🔍 AI Insight: Water Supply and Healthcare complaints are consistently high, "
        "indicating infrastructure stress in multiple zones."
    )

