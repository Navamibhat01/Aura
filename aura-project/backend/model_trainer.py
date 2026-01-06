import pandas as pd
import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report
import ast

INPUT_FILE = r"F:\aura-project\backend\processed_listings.csv"
MODEL_FILE = r"F:\aura-project\backend\sustainability_model.pkl"
VECTORIZER_FILE = r"F:\aura-project\backend\tfidf_vectorizer.pkl"

def clean_text(raw_text):
    """
    Convert product_text into a plain string.
    Handles cases where the value is a JSON-like list of dicts.
    """
    if isinstance(raw_text, str):
        try:
            # Some rows are string representations of lists/dicts
            parsed = ast.literal_eval(raw_text)
            if isinstance(parsed, list):
                return " ".join(
                    item.get("value", "") if isinstance(item, dict) else str(item)
                    for item in parsed
                )
            elif isinstance(parsed, dict):
                return parsed.get("value", "")
        except Exception:
            # If it's not JSON-like, just return as is
            return raw_text
    elif isinstance(raw_text, list):
        return " ".join(map(str, raw_text))
    return str(raw_text)

def main():
    print("📥 Loading dataset...")
    df = pd.read_csv(INPUT_FILE)

    print("🔄 Cleaning text...")
    df["clean_text"] = df["product_text"].apply(clean_text)

    X = df["clean_text"]
    y = df["sustainability_label"]

    print("✂️ Splitting data...")
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    print("🔠 Vectorizing text with TF-IDF...")
    vectorizer = TfidfVectorizer(max_features=5000, stop_words="english")
    X_train_tfidf = vectorizer.fit_transform(X_train)
    X_test_tfidf = vectorizer.transform(X_test)

    print("🤖 Training Logistic Regression model...")
    model = LogisticRegression(max_iter=1000, class_weight="balanced")
    model.fit(X_train_tfidf, y_train)

    print("📊 Evaluating model...")
    y_pred = model.predict(X_test_tfidf)
    print(classification_report(y_test, y_pred))

    print("💾 Saving model and vectorizer...")
    joblib.dump(model, MODEL_FILE)
    joblib.dump(vectorizer, VECTORIZER_FILE)

    print(f"✅ Done! Model saved to {MODEL_FILE}, vectorizer saved to {VECTORIZER_FILE}")

if __name__ == "__main__":
    main()
