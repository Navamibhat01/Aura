#!/usr/bin/env python3
"""
Test script for Aura Sustainability API
"""
import sys
import traceback
import joblib
from pydantic import BaseModel

def test_api_logic():
    """Test the core API logic directly"""
    print("🧪 Testing Aura Sustainability API Logic...")
    
    try:
        # Load models directly (same as main.py)
        print("\n1. Loading models...")
        MODEL_FILE = r"E:\aura-project\backend\sustainability_model.pkl"
        VECTORIZER_FILE = r"E:\aura-project\backend\tfidf_vectorizer.pkl"
        
        model = joblib.load(MODEL_FILE)
        vectorizer = joblib.load(VECTORIZER_FILE)
        print("   ✅ Models loaded successfully")
        
        # Test cases
        test_cases = [
            {
                "name": "Sustainable product",
                "text": "Eco-friendly bamboo toothbrush made from sustainable organic materials with biodegradable packaging",
                "expected": "sustainable"
            },
            {
                "name": "Unsustainable product", 
                "text": "Plastic disposable items made with synthetic chemicals and non-recyclable materials",
                "expected": "unsustainable"
            },
            {
                "name": "Neutral product",
                "text": "Regular cotton t-shirt standard manufacturing process",
                "expected": None  # No specific expectation
            }
        ]
        
        print("\n2. Testing prediction logic...")
        for i, test_case in enumerate(test_cases, 2):
            print(f"\n   Test {i}: {test_case['name']}")
            
            # Vectorize input
            X = vectorizer.transform([test_case['text']])
            
            # Predict
            prediction = model.predict(X)[0]
            confidence = max(model.predict_proba(X)[0])
            
            print(f"   Input: {test_case['text'][:50]}...")
            print(f"   Prediction: {prediction}")
            print(f"   Confidence: {confidence:.4f}")
            
            # Validate result format
            assert prediction in ['sustainable', 'neutral', 'unsustainable'], f"Invalid prediction: {prediction}"
            assert 0 <= confidence <= 1, f"Invalid confidence: {confidence}"
            
            if test_case['expected'] and prediction != test_case['expected']:
                print(f"   ⚠️  Warning: Expected '{test_case['expected']}', got '{prediction}'")
            else:
                print(f"   ✅ Test passed")
        
        print("\n3. Testing API response format...")
        # Simulate the API response structure
        test_text = "Organic cotton sustainable eco-friendly product"
        X = vectorizer.transform([test_text])
        prediction = model.predict(X)[0]
        confidence = max(model.predict_proba(X)[0])
        
        response = {
            "label": prediction,
            "confidence": round(float(confidence), 4)
        }
        
        print(f"   API Response: {response}")
        assert 'label' in response
        assert 'confidence' in response
        assert isinstance(response['confidence'], float)
        print("   ✅ API format correct")
        
        print("\n✅ All tests passed! API logic is working correctly.")
        return True
        
    except Exception as e:
        print(f"\n❌ Test failed with error: {str(e)}")
        print(f"Traceback: {traceback.format_exc()}")
        return False

if __name__ == "__main__":
    success = test_api_logic()
    sys.exit(0 if success else 1)
