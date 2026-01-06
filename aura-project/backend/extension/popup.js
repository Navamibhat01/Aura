// popup.js - Enhanced Aura Sustainability Extension

// Sample green alternatives data
const greenAlternatives = [
    {
        name: "Eco-Friendly Option 1",
        image: "https://via.placeholder.com/70x70/2fd07a/ffffff?text=ECO",
        link: "#"
    },
    {
        name: "Sustainable Choice",
        image: "https://via.placeholder.com/70x70/1ea55e/ffffff?text=SUS",
        link: "#"
    }
];

function updateScoreCircle(score) {
    const scoreCircle = document.getElementById('scoreCircle');
    const scoreValue = document.getElementById('scoreValue');
    
    scoreCircle.style.setProperty('--percent', score);
    scoreValue.textContent = score;
}

function updateMetrics(prediction) {
    const ecoMaterials = document.getElementById('ecoMaterials');
    const ethicalSourcing = document.getElementById('ethicalSourcing');
    const recyclablePackaging = document.getElementById('recyclablePackaging');
    
    // Based on prediction, update metrics
    const isGood = prediction && prediction.label === 'sustainable';
    const isNeutral = prediction && prediction.label === 'neutral';
    
    // Update icons and status based on sustainability level
    if (isGood) {
        updateMetric(ecoMaterials, true);
        updateMetric(ethicalSourcing, true);
        updateMetric(recyclablePackaging, true);
    } else if (isNeutral) {
        updateMetric(ecoMaterials, true);
        updateMetric(ethicalSourcing, false);
        updateMetric(recyclablePackaging, true);
    } else {
        updateMetric(ecoMaterials, false);
        updateMetric(ethicalSourcing, false);
        updateMetric(recyclablePackaging, false);
    }
}

function updateMetric(metricElement, isPositive) {
    const iconBox = metricElement.querySelector('.icon-box');
    const statusTick = metricElement.querySelector('.tick');
    
    if (isPositive) {
        iconBox.classList.remove('icon-yellow');
        iconBox.classList.add('icon-checked');
        statusTick.textContent = '✓';
        statusTick.style.color = 'var(--accent-green)';
    } else {
        iconBox.classList.remove('icon-checked');
        iconBox.classList.add('icon-yellow');
        statusTick.textContent = '✗';
        statusTick.style.color = '#f0b429';
    }
}

function loadGreenAlternatives() {
    const alternativesGrid = document.getElementById('alternativesGrid');
    const altCount = document.getElementById('altCount');
    
    altCount.textContent = `${greenAlternatives.length} options`;
    
    alternativesGrid.innerHTML = '';
    greenAlternatives.forEach(alt => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${alt.image}" alt="${alt.name}" />
            <div class="pname">${alt.name}</div>
            <div class="plink" onclick="window.open('${alt.link}', '_blank')">View Product</div>
        `;
        alternativesGrid.appendChild(card);
    });
}

function setupEventListeners() {
    // Close button
    const closeBtn = document.getElementById('closeBtn');
    closeBtn.addEventListener('click', () => {
        window.close();
    });
    
    // Why this score button
    const whyScore = document.getElementById('whyScore');
    whyScore.addEventListener('click', () => {
        alert('Sustainability factors:\n• Material composition\n• Manufacturing process\n• Packaging materials\n• Brand certifications');
    });
    
    // Action buttons
    document.getElementById('shareBtn').addEventListener('click', () => {
        navigator.clipboard.writeText('Check out this sustainability score from Aura!');
        alert('Link copied to clipboard!');
    });
    
    document.getElementById('reportBtn').addEventListener('click', () => {
        alert('Report functionality coming soon!');
    });
    
    document.getElementById('settingsBtn').addEventListener('click', () => {
        alert('Settings panel coming soon!');
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setupEventListeners();
    loadGreenAlternatives();
    
    // Load prediction data
    chrome.storage.local.get(["prediction", "productData"], (data) => {
        if (data.prediction) {
            let label = data.prediction.label;
            let confidence = data.prediction.confidence;

            // Map labels to numeric sustainability score
            let scoreMap = {
                "sustainable": Math.min(95, Math.floor(75 + (confidence * 20))),
                "neutral": Math.floor(40 + (confidence * 20)),
                "unsustainable": Math.max(5, Math.floor(20 - (confidence * 15)))
            };

            let numericScore = scoreMap[label] || 50;
            
            updateScoreCircle(numericScore);
            updateMetrics(data.prediction);
            
            console.log(`🌱 Prediction: ${label}, 📊 Confidence: ${(confidence * 100).toFixed(2)}%, 💯 Score: ${numericScore}/100`);
        } else {
            // Default state when no prediction is available
            updateScoreCircle(50);
            console.log("No prediction yet. Open a product page.");
        }
    });
});
