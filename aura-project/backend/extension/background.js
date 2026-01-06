// background.js - Enhanced Aura Background Script

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "prediction_result") {
        // Store both prediction and product data
        chrome.storage.local.set({ 
            prediction: message.result,
            productData: message.productData || null,
            timestamp: Date.now()
        });
        
        console.log('💾 Aura: Stored prediction data', message.result);
    }
});

// Optional: Clean up old data
chrome.runtime.onStartup.addListener(() => {
    chrome.storage.local.clear();
    console.log('🧹 Aura: Cleared old storage data');
});
