// content.js - Enhanced Aura Content Script

let auraPanel = null;
let isProcessing = false;

function getProductData() {
    const data = {
        title: null,
        description: null,
        price: null,
        brand: null,
        features: []
    };
    
    // Get product title
    const titleElement = document.querySelector('#productTitle') || document.querySelector('.product-title');
    if (titleElement) data.title = titleElement.innerText.trim();
    
    // Get product description from multiple sources
    const descSources = [
        '#feature-bullets',
        '#productDescription',
        '.a-unordered-list.a-nostyle.a-vertical.feature',
        '.product-description'
    ];
    
    for (const selector of descSources) {
        const element = document.querySelector(selector);
        if (element) {
            data.description = element.innerText.trim();
            break;
        }
    }
    
    // Get price
    const priceElement = document.querySelector('.a-price-whole') || 
                        document.querySelector('.a-price .a-offscreen') ||
                        document.querySelector('[data-testid="price-current"]');
    if (priceElement) data.price = priceElement.innerText.trim();
    
    // Get brand
    const brandElement = document.querySelector('#bylineInfo') || 
                        document.querySelector('.brand') ||
                        document.querySelector('[data-testid="brand-name"]');
    if (brandElement) data.brand = brandElement.innerText.trim();
    
    return data;
}

function sendProductDataToBackend(productData) {
    if (isProcessing || !productData.description) return;
    
    isProcessing = true;
    console.log('📊 Analyzing product sustainability...', productData.title);
    
    fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: productData.description }),
    })
    .then(res => res.json())
    .then(data => {
        console.log("🌱 Sustainability Prediction:", data);

        // Save both prediction and product data
        chrome.runtime.sendMessage({
            action: "prediction_result",
            result: data,
            productData: productData
        });
        
        // Show sustainability panel
        showAuraPanel(data, productData);
        
        isProcessing = false;
    })
    .catch(err => {
        console.error("❌ Error calling Aura backend:", err);
        isProcessing = false;
    });
}

function createAuraPanel(prediction, productData) {
    const panel = document.createElement('div');
    panel.className = 'aura-sustainability-panel';
    panel.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        width: 320px;
        background: linear-gradient(180deg, #0b1116, #081018);
        border-radius: 12px;
        padding: 16px;
        color: #e6eef6;
        font-family: 'Inter', 'Segoe UI', Roboto, Arial, sans-serif;
        z-index: 10000;
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        border: 1px solid rgba(255,255,255,0.08);
    `;
    
    const scoreMap = {
        "sustainable": Math.min(95, Math.floor(75 + (prediction.confidence * 20))),
        "neutral": Math.floor(40 + (prediction.confidence * 20)),
        "unsustainable": Math.max(5, Math.floor(20 - (prediction.confidence * 15)))
    };
    
    const score = scoreMap[prediction.label] || 50;
    const confidence = (prediction.confidence * 100).toFixed(1);
    
    panel.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <div style="display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 16px;">
                <div style="width: 8px; height: 8px; background: #2fd07a; border-radius: 50%;"></div>
                Aura Sustainability
            </div>
            <button id="aura-close" style="background: none; border: none; color: #fff; font-size: 18px; cursor: pointer;">×</button>
        </div>
        
        <div style="text-align: center; margin-bottom: 16px;">
            <div style="width: 100px; height: 100px; border-radius: 50%; background: conic-gradient(#2fd07a ${score}%, #2a2f38 0); display: flex; align-items: center; justify-content: center; margin: 0 auto;">
                <div style="width: 80px; height: 80px; background: #0b1220; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: 700;">
                    <div style="font-size: 20px;">${score}</div>
                    <div style="font-size: 10px; color: #9aa4af;">/100</div>
                </div>
            </div>
            <div style="margin-top: 8px; font-size: 12px; color: #9aa4af;">Sustainability Score</div>
        </div>
        
        <div style="background: #0b1220; padding: 8px 12px; border-radius: 8px; margin-bottom: 12px; font-size: 12px;">
            <div><strong>Product:</strong> ${productData.title ? productData.title.substring(0, 40) + '...' : 'Unknown'}</div>
            <div style="margin-top: 4px;"><strong>Prediction:</strong> ${prediction.label} (${confidence}% confidence)</div>
        </div>
        
        <button id="aura-details" style="width: 100%; background: #2fd07a; border: none; color: white; padding: 8px; border-radius: 6px; cursor: pointer; font-weight: 600;">View Details</button>
    `;
    
    return panel;
}

function showAuraPanel(prediction, productData) {
    // Remove existing panel
    if (auraPanel) {
        auraPanel.remove();
    }
    
    // Create and show new panel
    auraPanel = createAuraPanel(prediction, productData);
    document.body.appendChild(auraPanel);
    
    // Add event listeners
    document.getElementById('aura-close').addEventListener('click', () => {
        auraPanel.remove();
        auraPanel = null;
    });
    
    document.getElementById('aura-details').addEventListener('click', () => {
        // This would open the extension popup or detailed view
        alert('Open extension popup for detailed sustainability insights!');
    });
    
    // Auto-hide after 10 seconds
    setTimeout(() => {
        if (auraPanel) {
            auraPanel.style.opacity = '0.7';
        }
    }, 10000);
}

// Enhanced page detection and monitoring
function initializeAura() {
    // Check if we're on a product page
    if (!window.location.href.includes('amazon.') || 
        (!window.location.href.includes('/dp/') && !window.location.href.includes('/product/'))) {
        return;
    }
    
    console.log('🌱 Aura: Initializing sustainability analysis...');
    
    const checkForProduct = () => {
        const productData = getProductData();
        if (productData.description && productData.title) {
            sendProductDataToBackend(productData);
            return true;
        }
        return false;
    };
    
    // Try immediate check
    if (!checkForProduct()) {
        // If not ready, observe for changes
        const observer = new MutationObserver((mutations) => {
            if (checkForProduct()) {
                observer.disconnect();
            }
        });
        
        observer.observe(document.body, { 
            childList: true, 
            subtree: true 
        });
        
        // Stop observing after 10 seconds
        setTimeout(() => observer.disconnect(), 10000);
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAura);
} else {
    initializeAura();
}
