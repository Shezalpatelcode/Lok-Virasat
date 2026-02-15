// Artisan Profile Display

document.addEventListener('DOMContentLoaded', function() {
    loadArtisanProfile();
});

function loadArtisanProfile() {
    // Get artisan data from sessionStorage
    const artisanDataStr = sessionStorage.getItem('artisanData');
    
    if (!artisanDataStr) {
        // If no data, show sample profile
        loadSampleProfile();
        return;
    }
    
    const artisanData = JSON.parse(artisanDataStr);
    
    // Check if this is a new registration
    const urlParams = new URLSearchParams(window.location.search);
    const isNew = urlParams.get('new') === 'true';
    
    if (isNew) {
        // Show success message
        document.getElementById('successMessage').style.display = 'block';
        
        // Scroll to success message
        setTimeout(() => {
            document.getElementById('successMessage').scrollIntoView({ behavior: 'smooth' });
        }, 100);
    }
    
    // Populate profile
    populateProfile(artisanData);
}

function populateProfile(data) {
    // Set initials
    const initials = data.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    document.getElementById('artisanInitials').textContent = initials;
    
    // Set basic info
    document.getElementById('artisanName').textContent = data.name;
    document.getElementById('artisanSkill').textContent = data.skillType;
    document.getElementById('artisanLocation').textContent = data.districtName;
    document.title = `${data.name} - Artisan Profile - Lok Virasat`;
    
    // Set description
    document.getElementById('artisanDescription').textContent = data.description;
    
    // Set family tradition if provided
    if (data.familyTradition) {
        document.getElementById('familySection').style.display = 'block';
        document.getElementById('artisanFamily').textContent = data.familyTradition;
    }
    
    // Set experience if provided
    if (data.experience) {
        document.getElementById('experienceSection').style.display = 'block';
        document.getElementById('artisanExperience').textContent = 
            `${data.experience} years of experience practicing ${data.skillType}`;
    }
    
    // Set contact info
    document.querySelector('#artisanPhone span').textContent = data.phone;
    
    if (data.email) {
        document.getElementById('artisanEmail').style.display = 'block';
        document.querySelector('#artisanEmail span').textContent = data.email;
    }
    
    // Set breadcrumb
    const districtLink = document.getElementById('districtLink');
    if (data.districtId) {
        districtLink.href = `district.html?id=${data.districtId}`;
        districtLink.textContent = data.districtName.split(',')[0];
    }
}

function loadSampleProfile() {
    // Sample artisan profile for demonstration
    const sampleData = {
        name: "Ramesh Kumar",
        districtId: "1",
        districtName: "Varanasi, Uttar Pradesh",
        skillType: "Banarasi Silk Weaving",
        description: "I am a third-generation silk weaver from Varanasi, specializing in traditional Banarasi silk sarees with intricate gold and silver brocade work. My family has been practicing this art for over 75 years, and I learned the craft from my grandfather. Each saree I create takes 2-4 weeks to complete, depending on the complexity of the design. I use traditional handlooms and follow age-old techniques passed down through generations.",
        phone: "+91 98765 43210",
        email: "ramesh.weaver@example.com",
        experience: "25",
        familyTradition: "My grandfather started our family weaving business in 1948. He learned the craft from master weavers in Varanasi and established our workshop near the Ganges. My father continued the tradition, and now I am teaching my son the same techniques, ensuring this beautiful art form continues for future generations."
    };
    
    populateProfile(sampleData);
}
