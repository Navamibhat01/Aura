from fastapi import FastAPI
from pydantic import BaseModel
import joblib

# Paths to model + vectorizer
MODEL_FILE = r"E:\aura-project\backend\sustainability_model.pkl"
VECTORIZER_FILE = r"E:\aura-project\backend\tfidf_vectorizer.pkl"

# Load model and vectorizer once
print("🔄 Loading ML model and vectorizer...")
model = joblib.load(MODEL_FILE)
vectorizer = joblib.load(VECTORIZER_FILE)
print("✅ Model and vectorizer loaded!")

# FastAPI app
app = FastAPI(title="Aura Sustainability API")

# Input schema
class ProductRequest(BaseModel):
    text: str  # product description text

# Output schema
class PredictionResponse(BaseModel):
    label: str
    confidence: float

@app.get("/")
def root():
    return {"message": "Aura API is running 🚀"}

@app.post("/predict", response_model=PredictionResponse)
def predict_product(request: ProductRequest):
    try:
        # Vectorize input
        X = vectorizer.transform([request.text])
        
        # Predict
        prediction = model.predict(X)[0]
        confidence = max(model.predict_proba(X)[0])  # highest probability
        
        return PredictionResponse(label=prediction, confidence=round(float(confidence), 4))
    except Exception as e:
        return {"error": str(e)}
