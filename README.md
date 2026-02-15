# Lok Virasat - Frontend Prototype

A minimal frontend prototype for the Lok Virasat cultural discovery platform.

## Overview

This prototype demonstrates the user interface and navigation flow for Lok Virasat, a district-wise cultural discovery web application showcasing India's rich cultural heritage.

## Features Implemented

- **Homepage**: Platform overview with district navigation
- **AI Voice Demo Page**: Dedicated page showcasing AI voice narration
- **Artisan Registration**: Complete registration form for traditional craftspeople
  - Multi-field form with validation
  - Required fields: name, district, skill type, description, contact
  - Optional fields: experience, family tradition, email
  - Clear messaging about platform purpose and benefits
- **Artisan Profile Display**: Professional artisan profile pages
  - Displays all artisan information
  - Shows visibility and recognition benefits
  - Links to district and related content
  - Success confirmation for new registrations
- **District Pages**: Display district information and associated products
- **Product Detail Pages**: Show detailed product information with cultural context
- **AI Voice Narration**: Real-time text-to-speech using Web Speech API
  - Works in all modern browsers (Chrome, Firefox, Edge, Safari)
  - Natural voice quality with configurable settings
  - Visual feedback during playback (animated button and wave indicator)
  - Play/pause controls
- **Search Functionality**: Search across districts and products
- **Responsive Design**: Mobile-friendly layout adapting to different screen sizes
- **Navigation**: Breadcrumb navigation and consistent header across pages

## Technology Stack

- HTML5
- CSS3 (with responsive design)
- Vanilla JavaScript
- Static sample data (no backend required)

## File Structure

```
lok-virasat-prototype/
├── index.html              # Homepage
├── demo.html               # AI Voice Demo page
├── artisan-register.html   # Artisan registration form (NEW!)
├── artisan-profile.html    # Artisan profile display (NEW!)
├── district.html           # District detail page
├── product.html            # Product detail page
├── styles.css              # All styles
├── data.js                 # Sample data
├── script.js               # Homepage functionality
├── artisan-register.js     # Registration form handler (NEW!)
├── artisan-profile.js      # Profile display logic (NEW!)
├── district.js             # District page functionality (with AI voice)
├── product.js              # Product page functionality (with AI voice)
└── README.md               # This file
```

## How to Run

1. Open `index.html` in a web browser
2. Click "🎙️ Try AI Voice Demo" to see the AI narration feature
3. Click "Register as Artisan" to see the artisan registration flow
4. Or navigate to `demo.html` or `artisan-register.html` directly
5. No server or build process required
6. Navigate through districts and products using the interface
7. Click "Play Voice Description" buttons to hear AI narration
8. Fill out the artisan registration form to see a sample profile

## Artisan Registration Flow

The prototype demonstrates the complete artisan registration workflow:

1. **Access Registration**: Click "Register as Artisan" from any page
2. **View Benefits**: See why artisans should register (visibility, government linkages, etc.)
3. **Fill Form**: Complete the registration form with:
   - Required: Name, District, Skill Type, Description, Phone
   - Optional: Email, Years of Experience, Family Tradition
4. **Submit**: Click "Register as Artisan" button
5. **View Profile**: Automatically redirected to artisan profile page
6. **Success Confirmation**: See success message and complete profile

**Data Storage**: Uses browser sessionStorage (no backend required). Data persists during the browser session for demonstration purposes.

## AI Voice Narration

The prototype uses the **Web Speech API** (browser's built-in text-to-speech) to demonstrate AI voice interaction:

- **No external APIs required** - works offline
- **Natural voice quality** - uses high-quality system voices
- **Real-time generation** - instant playback
- **Visual feedback** - animated indicators during playback
- **Browser support**: Chrome, Firefox, Edge, Safari

### How It Works

1. Click any "Play Voice Description" button
2. The browser's text-to-speech engine converts text to speech
3. Visual indicators show when narration is active
4. Click again to stop playback

This demonstrates how the full application would integrate with services like:
- ElevenLabs API
- Google Cloud Text-to-Speech
- AWS Polly
- Azure Speech Services

## Sample Data

The prototype includes sample data for 6 districts:
- Varanasi (Uttar Pradesh)
- Jaipur (Rajasthan)
- Mysuru (Karnataka)
- Kutch (Gujarat)
- Thanjavur (Tamil Nadu)
- Kolkata (West Bengal)

Each district has associated cultural products and skills.

## Features Not Implemented (Prototype Limitations)

- Backend API integration
- Database connectivity (using sessionStorage for demo)
- External AI voice services (using browser TTS instead)
- User authentication
- Content management system
- Real image uploads (using placeholder images)
- Advanced filtering
- Voice customization (accent, speed, language selection)
- Artisan profile editing or deletion
- Admin approval workflow for artisan registrations
- Payment or transaction processing (by design - platform is non-commercial)

## Next Steps

To build the full application:
1. Implement backend API (FastAPI/Python)
2. Set up PostgreSQL database
3. Integrate AI text-to-speech service
4. Add content management capabilities
5. Implement user authentication
6. Deploy to production environment

## Design Reference

This prototype is based on the design specifications in `.kiro/specs/lok-virasat/design.md`

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Responsive Breakpoints

- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: > 768px

## License

This is a prototype for the AI-for-Bharat hackathon.
