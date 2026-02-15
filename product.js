// Product page functionality

document.addEventListener('DOMContentLoaded', function() {
    loadProductPage();
    setupConnectForm();
});

function loadProductPage() {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        window.location.href = 'index.html';
        return;
    }
    
    // Load product data
    const product = getProductById(productId);
    
    if (!product) {
        alert('Product not found');
        window.location.href = 'index.html';
        return;
    }
    
    // Get district information
    const district = getDistrictById(product.districtId);
    
    // Update page content
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productDistrict').textContent = district.name;
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('productContext').textContent = product.culturalContext;
    document.title = `${product.name} - Lok Virasat`;
    
    // Update image
    const productImage = document.getElementById('productImage');
    productImage.src = product.image;
    productImage.alt = product.name;
    
    // Update breadcrumb link
    const districtLink = document.getElementById('districtLink');
    districtLink.textContent = district.name;
    districtLink.href = `district.html?id=${district.id}`;
    
    // Load artisans
    loadArtisans(product.artisanIds);
}

function loadArtisans(artisanIds) {
    const artisansList = document.getElementById('artisansList');
    const selectArtisan = document.getElementById('selectArtisan');
    
    if (!artisanIds || artisanIds.length === 0) {
        artisansList.innerHTML = '<p class="no-artisans">No artisans registered for this product yet.</p>';
        return;
    }
    
    const artisans = getArtisansByIds(artisanIds);
    
    artisansList.innerHTML = '';
    
    artisans.forEach(artisan => {
        // Create artisan card
        const card = document.createElement('div');
        card.className = 'artisan-card';
        
        const initials = artisan.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
        
        card.innerHTML = `
            <div class="artisan-card-avatar">${initials}</div>
            <div class="artisan-card-info">
                <h4 class="artisan-card-name">${artisan.name}</h4>
                <p class="artisan-card-skill">${artisan.skillType}</p>
                <p class="artisan-card-experience">${artisan.experience} years experience</p>
            </div>
            <button class="artisan-contact-btn" onclick="selectArtisanForConnect(${artisan.id}, '${artisan.name}')">
                Contact Artisan
            </button>
        `;
        
        artisansList.appendChild(card);
        
        // Add to dropdown
        const option = document.createElement('option');
        option.value = artisan.id;
        option.textContent = `${artisan.name} (${artisan.experience} years exp.)`;
        selectArtisan.appendChild(option);
    });
}

function selectArtisanForConnect(artisanId, artisanName) {
    // Scroll to connect form
    document.querySelector('.connect-to-buy-section').scrollIntoView({ behavior: 'smooth' });
    
    // Select the artisan in dropdown
    document.getElementById('selectArtisan').value = artisanId;
    
    // Focus on name field
    setTimeout(() => {
        document.getElementById('buyerName').focus();
    }, 500);
}

function setupConnectForm() {
    const form = document.getElementById('connectForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const buyerName = document.getElementById('buyerName').value;
        const buyerContact = document.getElementById('buyerContact').value;
        const artisanId = document.getElementById('selectArtisan').value;
        const message = document.getElementById('buyerMessage').value;
        
        if (!artisanId) {
            alert('Please select an artisan to connect with');
            return;
        }
        
        const artisan = getArtisanById(artisanId);
        const product = getProductById(new URLSearchParams(window.location.search).get('id'));
        
        // Store connection request (in real app, this would go to backend)
        const connectionRequest = {
            buyerName,
            buyerContact,
            artisanId,
            artisanName: artisan.name,
            productId: product.id,
            productName: product.name,
            message,
            timestamp: new Date().toISOString()
        };
        
        sessionStorage.setItem('connectionRequest', JSON.stringify(connectionRequest));
        
        // Show success message
        showConnectionSuccess(artisan.name);
    });
}

function showConnectionSuccess(artisanName) {
    // Create success modal
    const modal = document.createElement('div');
    modal.className = 'connection-modal';
    modal.innerHTML = `
        <div class="connection-modal-content">
            <div class="success-icon-large">✓</div>
            <h2>Connection Request Sent!</h2>
            <p>Your interest has been registered with <strong>${artisanName}</strong>.</p>
            <p class="modal-note">
                The artisan will be notified of your interest. This is a non-transactional platform - 
                you may be contacted directly to discuss the craft and potential purchase arrangements.
            </p>
            <div class="modal-actions">
                <button onclick="closeConnectionModal()" class="modal-button primary">Continue Exploring</button>
                <a href="artisan-register.html" class="modal-button secondary">Register as Artisan</a>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Reset form
    document.getElementById('connectForm').reset();
}

function closeConnectionModal() {
    const modal = document.querySelector('.connection-modal');
    if (modal) {
        modal.remove();
    }
}

// Voice narration functionality
let currentSpeech = null;
let isPlaying = false;

function playNarration() {
    // Combine description and cultural context for narration
    const description = document.getElementById('productDescription').textContent;
    const context = document.getElementById('productContext').textContent;
    const fullText = `${description} ${context}`;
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
    currentSpeech = new SpeechSynthesisUtterance(fullText);
    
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
