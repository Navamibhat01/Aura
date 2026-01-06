# Aura - Sustainability Insights 🌱

A modern browser extension that provides AI-powered sustainability insights for e-commerce products, helping users make more environmentally conscious purchasing decisions.

## Features

- **🎯 Real-time Analysis**: Automatically analyzes product descriptions and provides sustainability scores
- **📊 Visual Dashboard**: Beautiful circular progress indicators and metrics display
- **🔍 Detailed Insights**: Shows eco-materials, ethical sourcing, and recyclable packaging information
- **🌿 Green Alternatives**: Suggests more sustainable product alternatives
- **⚡ Fast & Accurate**: Powered by machine learning for quick and reliable predictions

## Screenshots

The extension displays sustainability insights with:
- Circular sustainability score (85/100)
- Eco-Materials ✓
- Ethical Sourcing ✓ 
- Recyclable Packaging ✓
- Green Alternatives section with 2+ options

## Project Structure

```
aura-project/
├── backend/                 # FastAPI backend server
│   ├── extension/          # Chrome extension files
│   │   ├── manifest.json   # Extension manifest
│   │   ├── popup.html      # Modern popup UI
│   │   ├── popup.css       # Styling
│   │   ├── popup.js        # Popup functionality
│   │   ├── content.js      # Content script for web pages
│   │   └── background.js   # Background service worker
│   ├── main.py            # FastAPI server
│   ├── sustainability_model.pkl    # Trained ML model
│   ├── tfidf_vectorizer.pkl       # Text vectorizer
│   ├── test_api.py        # API test script
│   └── start_server.py    # Server startup script
└── dataset/               # Training data
```

## Setup Instructions

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install fastapi uvicorn joblib scikit-learn pydantic httpx

# Test the API
python test_api.py

# Start the server
python start_server.py
```
h
The server will run on `http://127.0.0.1:8000`

### 2. Chrome Extension Setup

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (top right toggle)
3. Click "Load unpacked"
4. Select the `backend/extension` folder
5. The Aura extension should now be installed

### 3. Usage

1. **Start the Backend**: Run `python start_server.py` from the backend directory
2. **Browse Products**: Visit Amazon product pages
3. **View Insights**: The extension will automatically analyze products and show a sustainability panel
4. **Detailed View**: Click the extension icon for comprehensive insights

## API Endpoints

### GET `/`
Returns API status

### POST `/predict`
Analyzes product text and returns sustainability prediction

**Request:**
```json
{
  "text": "Eco-friendly bamboo toothbrush made from sustainable materials"
}
```

**Response:**
```json
{
  "label": "sustainable",
  "confidence": 0.8954
}
```

## Features in Detail

### 🎨 Modern UI Design
- Dark theme with green accents
- Circular progress indicators
- Smooth animations and transitions
- Responsive layout

### 🧠 AI-Powered Analysis
- Trained on sustainability-related product data
- Classifies products as: sustainable, neutral, or unsustainable
- Confidence scores for transparency

### 📱 Browser Integration
- Seamless Amazon integration
- Automatic product detection
- Non-intrusive overlay panels
- Extension popup for detailed insights

### 🌍 Sustainability Metrics
- **Eco-Materials**: Renewable/recycled materials usage
- **Ethical Sourcing**: Fair trade and ethical manufacturing
- **Recyclable Packaging**: End-of-life sustainability

## Technical Details

- **Backend**: FastAPI (Python)
- **ML Model**: Scikit-learn TF-IDF + Classification
- **Frontend**: Vanilla JavaScript + CSS
- **Extension**: Chrome Extension Manifest V3

## Testing

The API includes comprehensive tests:

```bash
python test_api.py
```

Tests cover:
- Model loading and prediction accuracy
- API endpoint functionality
- Response format validation
- Different product categories

## Development

### Running the Server
```bash
python start_server.py
```

### Testing Changes
```bash
python test_api.py
```

### Extension Development
1. Make changes to files in `extension/` folder
2. Reload the extension in Chrome
3. Test on product pages

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
1. Check the test script output
2. Verify the backend server is running
3. Ensure Chrome extension permissions are granted
4. Check browser console for error messages

---

**Made with 🌱 for a more sustainable future**
