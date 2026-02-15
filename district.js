// District page functionality

document.addEventListener('DOMContentLoaded', function() {
    loadDistrictPage();
});

function loadDistrictPage() {
    // Get district ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const districtId = urlParams.get('id');
    
    if (!districtId) {
        window.location.href = 'index.html';
        return;
    }
    
    // Load district data
    const district = getDistrictById(districtId);
    
    if (!district) {
        alert('District not found');
        window.location.href = 'index.html';
        return;
    }
    
    // Update page content
    document.getElementById('districtName').textContent = district.name;
    document.getElementById('districtTitle').textContent = district.name;
    document.getElementById('districtDescription').textContent = district.description;
    document.title = `${district.name} - Lok Virasat`;
    
    // Load products
    loadProducts(districtId);
}

function loadProducts(districtId) {
    const productsList = document.getElementById('productsList');
    const emptyMessage = document.getElementById('emptyMessage');
    const products = getProductsByDistrictId(districtId);
    
    if (products.length === 0) {
        productsList.style.display = 'none';
        emptyMessage.style.display = 'block';
        return;
    }
    
    productsList.innerHTML = '';
    emptyMessage.style.display = 'none';
    
    products.forEach(product => {
        const card = createProductCard(product);
        productsList.appendChild(card);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => navigateToProduct(product.id);
    
    const summary = product.description.substring(0, 100) + '...';
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-card-image">
        <div class="product-card-content">
            <h4 class="product-card-title">${product.name}</h4>
            <p class="product-card-summary">${summary}</p>
        </div>
    `;
    
    return card;
}

function navigateToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Voice narration functionality
let currentSpeech = null;
let isPlaying = false;

function playNarration() {
    const description = document.getElementById('districtDescription').textContent;
    const button = event.target;
    
    // Check if speech synthesis is supported
    if (!('speechSynthesis' in window)) {
        alert('Sorry, your browser does not support text-to-speech. Please try Chrome, Firefox, or Edge.');
        return;
    }
    
    // If already playing, stop it
    if (isPlaying) {
        stopNarration();
        return;
    }
    
    // Create speech synthesis utterance
    currentSpeech = new SpeechSynthesisUtterance(description);
    
    // Configure voice settings for better quality
    currentSpeech.rate = 0.9; // Slightly slower for clarity
    currentSpeech.pitch = 1.0;
    currentSpeech.volume = 1.0;
    
    // Try to use a high-quality voice if available
    const voices = speechSynthesis.getVoices();
    const preferredVoice = voices.find(voice => 
        voice.lang.startsWith('en') && 
        (voice.name.includes('Google') || voice.name.includes('Microsoft'))
    ) || voices.find(voice => voice.lang.startsWith('en'));
    
    if (preferredVoice) {
        currentSpeech.voice = preferredVoice;
    }
    
    // Update button state when speech starts
    currentSpeech.onstart = function() {
        isPlaying = true;
        button.textContent = '⏸️ Pause Narration';
        button.classList.add('playing');
    };
    
    // Update button state when speech ends
    currentSpeech.onend = function() {
        isPlaying = false;
        button.textContent = '🔊 Play Voice Description';
        button.classList.remove('playing');
        currentSpeech = null;
    };
    
    // Handle errors
    currentSpeech.onerror = function(event) {
        console.error('Speech synthesis error:', event);
        isPlaying = false;
        button.textContent = '🔊 Play Voice Description';
        button.classList.remove('playing');
        alert('An error occurred during narration. Please try again.');
    };
    
    // Start speaking
    speechSynthesis.speak(currentSpeech);
}

function stopNarration() {
    if (currentSpeech) {
        speechSynthesis.cancel();
        isPlaying = false;
        const button = document.querySelector('.narration-button');
        if (button) {
            button.textContent = '🔊 Play Voice Description';
            button.classList.remove('playing');
        }
        currentSpeech = null;
    }
}

// Load voices when they become available
if ('speechSynthesis' in window) {
    speechSynthesis.onvoiceschanged = function() {
        speechSynthesis.getVoices();
    };
}
