// Artisan Registration Form Handler

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('artisanForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = {
            name: document.getElementById('artisanName').value,
            districtId: document.getElementById('artisanDistrict').value,
            skillType: document.getElementById('skillType').value,
            description: document.getElementById('description').value,
            phone: document.getElementById('contactPhone').value,
            email: document.getElementById('contactEmail').value,
            experience: document.getElementById('experience').value,
            familyTradition: document.getElementById('familyTradition').value
        };
        
        // Get district name
        const districtSelect = document.getElementById('artisanDistrict');
        const districtName = districtSelect.options[districtSelect.selectedIndex].text;
        formData.districtName = districtName;
        
        // Store in sessionStorage for profile page
        sessionStorage.setItem('artisanData', JSON.stringify(formData));
        
        // Redirect to profile page
        window.location.href = 'artisan-profile.html?new=true';
    });
});
