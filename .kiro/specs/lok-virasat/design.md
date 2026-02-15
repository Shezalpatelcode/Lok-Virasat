# Design Document: Lok Virasat

## Overview

Lok Virasat is a web-based cultural discovery platform built with a modern three-tier architecture: a responsive frontend, a RESTful API backend, and a database layer. The system integrates an AI-powered text-to-speech service to provide voice narration for cultural content. The design prioritizes scalability, allowing unlimited products per district, and ensures responsive performance across devices.

The platform follows a content-centric architecture where districts serve as organizational units containing multiple cultural products and registered artisans. Users navigate through a hierarchical structure: Homepage → District Pages → Product Detail Pages / Artisan Profiles, with search functionality providing direct access to any content.

**Platform Purpose:** Lok Virasat serves as a facilitation and visibility platform for India's cultural heritage. It is not a government authority or commercial marketplace. The platform aims to:
- Document and showcase traditional crafts and cultural skills
- Provide visibility and recognition to artisans preserving heritage
- Facilitate future connections with government welfare schemes, export programs, and cultural initiatives
- Enable cultural exploration and education for the general public

## Architecture

### System Components

The platform consists of five primary components:

1. **Frontend Application**: Single-page application (SPA) built with modern web technologies, handling user interface, routing, and client-side state management
2. **Backend API**: RESTful API server managing business logic, data access, and external service integration
3. **Database**: Relational database storing district, product, and artisan information with efficient indexing for search operations
4. **Voice Narration Service**: External AI-powered text-to-speech API that generates audio from text descriptions
5. **Artisan Registration Module**: Subsystem managing artisan registration, profile creation, and visibility features

### Component Interactions

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         Frontend (Browser)                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐             │
│  │   Homepage   │  │District Pages│  │ Product Details  │             │
│  └──────────────┘  └──────────────┘  └──────────────────┘             │
│  ┌──────────────┐  ┌──────────────┐                                    │
│  │Artisan Reg   │  │Artisan Profile│                                   │
│  └──────────────┘  └──────────────┘                                    │
│         │                  │                    │                       │
│         └──────────────────┴────────────────────┘                       │
│                            │                                            │
│                    ┌───────▼────────┐                                   │
│                    │  Search Module │                                   │
│                    └───────┬────────┘                                   │
└────────────────────────────┼─────────────────────────────────────────────┘
                             │ HTTP/REST
                    ┌────────▼────────┐
                    │   Backend API   │
                    │  ┌───────────┐  │
                    │  │  Router   │  │
                    │  └─────┬─────┘  │
                    │  ┌─────▼─────┐  │
                    │  │Controllers│  │
                    │  └─────┬─────┘  │
                    │  ┌─────▼─────┐  │
                    │  │  Services │  │
                    │  │  - District│  │
                    │  │  - Product │  │
                    │  │  - Artisan │  │
                    │  │  - Search  │  │
                    │  └─────┬─────┘  │
                    └────────┼────────┘
                             │
              ┌──────────────┴──────────────┐
              │                             │
     ┌────────▼────────┐         ┌─────────▼──────────┐
     │    Database     │         │ Voice Narration    │
     │                 │         │     Service        │
     │ ┌─────────────┐ │         │   (External API)   │
     │ │  Districts  │ │         └────────────────────┘
     │ └─────────────┘ │
     │ ┌─────────────┐ │         ┌────────────────────┐
     │ │  Products   │ │         │  Future Integration│
     │ └─────────────┘ │         │  - Govt Schemes    │
     │ ┌─────────────┐ │         │  - Export Programs │
     │ │  Artisans   │ │         │  - Data Exports    │
     │ └─────────────┘ │         └────────────────────┘
     └─────────────────┘
```

### Data Flow

1. **Content Retrieval**: User requests → Frontend → Backend API → Database → Response chain back to user
2. **Search Operations**: Search query → Frontend → Backend API → Database query with text matching → Filtered results → Frontend display
3. **Voice Narration**: User triggers audio → Frontend → Backend API → Voice Narration Service → Audio stream → Frontend playback
4. **Artisan Registration**: Artisan submits form → Frontend validation → Backend API → Data validation → Database storage → Confirmation response
5. **Artisan Discovery**: User browses district → Frontend requests artisans → Backend API → Database query → Artisan profiles returned → Frontend display

## Components and Interfaces

### Frontend Components

#### Homepage Component
- Displays platform mission and overview
- Provides district navigation interface (dropdown, map, or list)
- Implements responsive layout with mobile-first approach
- Handles routing to district pages

#### District Page Component
- Fetches and displays district information
- Renders list of associated products
- Provides voice narration controls for district description
- Handles empty state when no products exist
- Links to individual product detail pages

#### Product Detail Component
- Displays comprehensive product information
- Shows cultural context and significance
- Renders product images if available
- Provides voice narration controls for product description
- Includes breadcrumb navigation back to district page

#### Search Component
- Provides search input with real-time or on-submit search
- Displays search results with district context
- Handles empty search results state
- Implements case-insensitive search
- Routes to selected results

#### Audio Player Component
- Controls for play, pause, stop
- Visual feedback for playback state
- Error handling for narration failures
- Integrates with Voice Narration Service

#### Artisan Registration Form Component
- Multi-step or single-page registration form
- Input fields for artisan details (name, district, skill, description, contact)
- Client-side validation for required fields
- File upload interface for work samples/media
- Clear messaging about platform purpose and benefits
- Disclaimer about non-commercial nature
- Success confirmation with next steps

#### Artisan Profile Component
- Displays comprehensive artisan information
- Shows artisan's district and skill category
- Renders work description and cultural context
- Displays submitted work media (images/videos)
- Shows contact information (privacy-conscious display)
- Links to related products and district
- Includes messaging about visibility and future opportunities
- No pricing or transaction features

#### Artisan Listing Component
- Grid or list view of artisans for a district
- Filter by skill category
- Sort by registration date or name
- Preview cards with key information
- Links to full artisan profiles
- Empty state with registration encouragement

### Backend API Endpoints

#### District Endpoints
```
GET /api/districts
- Returns list of all districts
- Response: [{ id, name, description, state, region }]

GET /api/districts/:id
- Returns specific district details
- Response: { id, name, description, state, region, products: [] }

GET /api/districts/:id/products
- Returns all products for a district
- Response: [{ id, name, summary, districtId }]
```

#### Product Endpoints
```
GET /api/products/:id
- Returns detailed product information
- Response: { id, name, description, culturalContext, districtId, districtName, images }

GET /api/products/search?q=query
- Searches products by name
- Response: [{ id, name, districtId, districtName }]
```

#### Search Endpoints
```
GET /api/search?q=query&type=all
- Searches across districts and products
- Response: { districts: [], products: [] }
```

#### Voice Narration Endpoints
```
POST /api/narration/generate
- Request: { text: string, language: string }
- Generates audio from text using external AI service
- Response: { audioUrl: string, duration: number }
```

#### Artisan Endpoints
```
POST /api/artisans/register
- Request: { name, districtId, skillType, description, contactDetails, workMedia }
- Registers a new artisan on the platform
- Response: { artisanId, status, message }

GET /api/artisans/:id
- Returns detailed artisan profile information
- Response: { id, name, district, skillType, description, contactDetails, workMedia, registrationDate }

GET /api/artisans/district/:districtId
- Returns all artisans registered for a specific district
- Response: [{ id, name, skillType, summary, districtId }]

GET /api/artisans/search?q=query
- Searches artisans by name or skill type
- Response: [{ id, name, skillType, districtId, districtName }]

GET /api/artisans
- Returns list of all registered artisans (with pagination)
- Query params: page, limit, skillType, district
- Response: { artisans: [], totalCount, page, limit }
```

### Backend Services

#### DistrictService
- `getAllDistricts()`: Retrieves all districts from database
- `getDistrictById(id)`: Retrieves specific district with products
- `getDistrictProducts(id)`: Retrieves products for a district

#### ProductService
- `getProductById(id)`: Retrieves detailed product information
- `searchProducts(query)`: Searches products by name

#### SearchService
- `search(query, type)`: Performs unified search across districts and products
- Implements case-insensitive text matching
- Returns results with relevance scoring

#### VoiceNarrationService
- `generateNarration(text, language)`: Calls external AI TTS API
- Handles API authentication and error responses
- Caches generated audio URLs for performance
- Implements retry logic for transient failures

#### ArtisanService
- `registerArtisan(artisanData)`: Validates and stores new artisan registration
- `getArtisanById(id)`: Retrieves detailed artisan profile
- `getArtisansByDistrict(districtId)`: Retrieves all artisans for a district
- `searchArtisans(query)`: Searches artisans by name or skill
- `updateArtisanProfile(id, updates)`: Updates artisan information (future)
- `validateContactInfo(contactDetails)`: Validates phone/email format
- `processWorkMedia(files)`: Handles uploaded work samples
- `exportArtisanData(format)`: Generates data exports for government integration

## Data Models

### District Model

```typescript
interface District {
  id: string;              // Unique identifier (UUID)
  name: string;            // District name (e.g., "Varanasi")
  description: string;     // Cultural and historical context
  state: string;           // Parent state name
  region: string;          // Geographic region (North, South, etc.)
  createdAt: Date;         // Timestamp
  updatedAt: Date;         // Timestamp
}
```

**Database Schema:**
```sql
CREATE TABLE districts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  state VARCHAR(255) NOT NULL,
  region VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(name, state)
);

CREATE INDEX idx_districts_name ON districts(name);
CREATE INDEX idx_districts_state ON districts(state);
```

### Product Model

```typescript
interface Product {
  id: string;              // Unique identifier (UUID)
  name: string;            // Product name (e.g., "Banarasi Silk")
  description: string;     // Detailed description
  culturalContext: string; // Historical and cultural significance
  districtId: string;      // Foreign key to District
  images: string[];        // Array of image URLs
  createdAt: Date;         // Timestamp
  updatedAt: Date;         // Timestamp
}
```

**Database Schema:**
```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  cultural_context TEXT NOT NULL,
  district_id UUID NOT NULL REFERENCES districts(id) ON DELETE CASCADE,
  images TEXT[],
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_district_id ON products(district_id);
CREATE INDEX idx_products_name ON products(name);
CREATE INDEX idx_products_search ON products USING gin(to_tsvector('english', name || ' ' || description));
```

### Voice Narration Cache Model

```typescript
interface NarrationCache {
  id: string;              // Unique identifier
  textHash: string;        // Hash of input text for cache lookup
  audioUrl: string;        // URL to generated audio file
  duration: number;        // Audio duration in seconds
  language: string;        // Language code
  createdAt: Date;         // Timestamp
  expiresAt: Date;         // Cache expiration
}
```

**Database Schema:**
```sql
CREATE TABLE narration_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  text_hash VARCHAR(64) NOT NULL UNIQUE,
  audio_url TEXT NOT NULL,
  duration INTEGER NOT NULL,
  language VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP NOT NULL
);

CREATE INDEX idx_narration_text_hash ON narration_cache(text_hash);
```

### Relationships

- One District has many Products (one-to-many)
- Products belong to exactly one District
- One District has many Artisans (one-to-many)
- Artisans belong to exactly one District
- Artisans can be associated with multiple Products (many-to-many, optional)
- Cascade delete: Removing a district removes all associated products and artisan associations
- No limit on number of products or artisans per district

### Artisan Model

```typescript
interface Artisan {
  id: string;                    // Unique identifier (UUID)
  name: string;                  // Artisan full name
  districtId: string;            // Foreign key to District
  skillType: string;             // Primary craft/skill category
  description: string;           // Detailed work description
  contactDetails: {              // Contact information
    phone?: string;              // Phone number (optional)
    email?: string;              // Email address (optional)
    whatsapp?: string;           // WhatsApp number (optional)
  };
  workMedia: string[];           // Array of image/video URLs
  yearsOfExperience?: number;    // Years practicing the craft (optional)
  familyTradition?: string;      // Family heritage background (optional)
  workshopLocation?: string;     // Workshop address (optional)
  registrationDate: Date;        // Registration timestamp
  status: string;                // 'pending', 'approved', 'published'
  visibility: boolean;           // Public visibility flag
  createdAt: Date;               // Timestamp
  updatedAt: Date;               // Timestamp
}
```

**Database Schema:**
```sql
CREATE TABLE artisans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  district_id UUID NOT NULL REFERENCES districts(id) ON DELETE CASCADE,
  skill_type VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  contact_phone VARCHAR(20),
  contact_email VARCHAR(255),
  contact_whatsapp VARCHAR(20),
  work_media TEXT[],
  years_of_experience INTEGER,
  family_tradition TEXT,
  workshop_location TEXT,
  registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50) DEFAULT 'pending',
  visibility BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT at_least_one_contact CHECK (
    contact_phone IS NOT NULL OR 
    contact_email IS NOT NULL OR 
    contact_whatsapp IS NOT NULL
  )
);

CREATE INDEX idx_artisans_district_id ON artisans(district_id);
CREATE INDEX idx_artisans_skill_type ON artisans(skill_type);
CREATE INDEX idx_artisans_name ON artisans(name);
CREATE INDEX idx_artisans_status ON artisans(status);
CREATE INDEX idx_artisans_search ON artisans USING gin(to_tsvector('english', name || ' ' || skill_type || ' ' || description));
```

### Artisan-Product Association Model (Optional)

```typescript
interface ArtisanProduct {
  id: string;              // Unique identifier
  artisanId: string;       // Foreign key to Artisan
  productId: string;       // Foreign key to Product
  role: string;            // 'creator', 'practitioner', 'expert'
  createdAt: Date;         // Timestamp
}
```

**Database Schema:**
```sql
CREATE TABLE artisan_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  artisan_id UUID NOT NULL REFERENCES artisans(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  role VARCHAR(50) DEFAULT 'practitioner',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(artisan_id, product_id)
);

CREATE INDEX idx_artisan_products_artisan ON artisan_products(artisan_id);
CREATE INDEX idx_artisan_products_product ON artisan_products(product_id);
```


## Correctness Properties

A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.

### Property 1: Responsive Layout Adaptation

*For any* page and any viewport width between 320px and 2560px, the page should render without horizontal scrolling and maintain proper layout structure.

**Validates: Requirements 1.3, 3.4, 7.1**

### Property 2: District Page Product Listing Completeness

*For any* district with associated products, the district page should display all products associated with that district without omission.

**Validates: Requirements 2.2**

### Property 3: Product Page Required Fields

*For any* product, the product detail page should display the product name, description, cultural context, and associated district information.

**Validates: Requirements 3.2, 3.3**

### Property 4: Product Navigation Round Trip

*For any* product selected from a district page, navigating to the product detail page and then back to the district page should return to the same district.

**Validates: Requirements 3.1**

### Property 5: Search Result Matching

*For any* search query, all returned results should have either a district name or product name that contains the query string (case-insensitive).

**Validates: Requirements 4.2**

### Property 6: Search Result Completeness

*For any* search result (district or product), the displayed result should include both the item name and its associated district name.

**Validates: Requirements 4.3**

### Property 7: Case-Insensitive Search Equivalence

*For any* search query string, searching with the lowercase version and the uppercase version should return the same set of results.

**Validates: Requirements 4.5**

### Property 8: Search Result Navigation

*For any* search result, selecting that result should navigate to the correct district or product page corresponding to the result's ID.

**Validates: Requirements 4.6**

### Property 9: Voice Narration Generation

*For any* valid text description, activating voice narration should result in audio being generated and playback starting.

**Validates: Requirements 5.3**

### Property 10: Playback Visual Feedback

*For any* active voice narration playback, the UI should display visual indicators showing that audio is currently playing.

**Validates: Requirements 5.5**

### Property 11: Data Persistence Round Trip

*For any* district or product created with valid data, storing it to the database and then retrieving it should return an equivalent object with all fields preserved.

**Validates: Requirements 6.1, 6.2**

### Property 12: Image Scaling Responsiveness

*For any* image displayed on the platform and any viewport width, the image should scale to fit within the viewport without causing horizontal overflow.

**Validates: Requirements 7.5**

### Property 13: Touch Navigation Adaptation

*For any* viewport width below 768px (mobile breakpoint), navigation elements should be adapted for touch interaction with appropriate sizing and spacing.

**Validates: Requirements 7.2**

### Property 14: Typography Contrast Compliance

*For any* text element on the platform, the contrast ratio between text and background should meet WCAG AA standards (minimum 4.5:1 for normal text).

**Validates: Requirements 8.1**

### Property 15: Heading Hierarchy Validity

*For any* page, the heading structure should follow proper hierarchical order (h1 → h2 → h3) without skipping levels.

**Validates: Requirements 8.2**

### Property 16: Keyboard Navigation Completeness

*For any* interactive element (buttons, links, inputs), the element should be reachable and operable using only keyboard navigation.

**Validates: Requirements 8.4**

### Property 17: Image Alternative Text Presence

*For any* image with available alternative text metadata, the rendered image element should include an alt attribute with that text.

**Validates: Requirements 8.5**

### Property 18: Loading State Visibility

*For any* asynchronous data loading operation, a loading indicator should be visible to the user while the operation is in progress.

**Validates: Requirements 8.6**

### Property 19: Navigation Header Consistency

*For any* page type (homepage, district page, product page), the navigation header should be present and contain the same core navigation elements.

**Validates: Requirements 9.1**

### Property 20: Breadcrumb Navigation Presence

*For any* product page, a navigation link to the parent district should be present, and for any district page, a navigation link to the homepage should be present.

**Validates: Requirements 9.2, 9.3**

### Property 21: Active Navigation Indication

*For any* page, the navigation interface should visually indicate which page or section is currently active.

**Validates: Requirements 9.4**

### Property 22: URL Routing Synchronization

*For any* navigation action, the browser URL should update to reflect the new page location.

**Validates: Requirements 9.5**

### Property 23: Error Logging Without Exposure

*For any* error that occurs in the system, the error should be logged with technical details for debugging, but user-facing messages should not expose sensitive technical information.

**Validates: Requirements 10.4**

### Property 24: Actionable Error Feedback

*For any* failed user action, the error message displayed should provide clear information about what went wrong and how to proceed.

**Validates: Requirements 10.5**

### Property 25: Artisan Registration Data Completeness

*For any* artisan registration submission with all required fields, the system should successfully store the artisan profile and return a confirmation.

**Validates: Requirements 11.2, 11.4**

### Property 26: Artisan Contact Validation

*For any* artisan registration, at least one valid contact method (phone, email, or WhatsApp) must be provided before the registration is accepted.

**Validates: Requirements 11.2**

### Property 27: Artisan District Association

*For any* registered artisan, the artisan profile should be correctly associated with their specified district and appear in that district's artisan listing.

**Validates: Requirements 12.1, 12.5**

### Property 28: Artisan Profile Required Fields Display

*For any* artisan profile page, the system should display all required fields: name, district, skill type, and work description.

**Validates: Requirements 12.4**

### Property 29: Artisan Search Result Matching

*For any* search query, all returned artisan results should have either an artisan name or skill type that contains the query string (case-insensitive).

**Validates: Requirements 12.8**

### Property 30: Artisan Data Persistence Round Trip

*For any* artisan registered with valid data, storing it to the database and then retrieving it should return an equivalent object with all fields preserved.

**Validates: Requirements 14.1, 14.3**

## Error Handling

### Frontend Error Handling

**Network Errors:**
- Implement retry logic with exponential backoff for failed API requests
- Display user-friendly error messages with retry buttons
- Maintain UI state during errors to prevent data loss

**404 Not Found:**
- Detect invalid district or product IDs
- Render dedicated 404 page with navigation options
- Provide search functionality on error pages

**Loading Failures:**
- Implement timeout handling (30 seconds default)
- Show error boundaries to prevent full page crashes
- Allow partial page rendering when some data fails to load

**Voice Narration Errors:**
- Catch TTS API failures gracefully
- Display error message with retry option
- Fall back to text-only display if narration unavailable

### Backend Error Handling

**Database Errors:**
- Implement connection pooling with retry logic
- Log database errors with context
- Return appropriate HTTP status codes (500 for server errors)
- Implement transaction rollback for data integrity

**External API Errors (Voice Narration):**
- Implement circuit breaker pattern for TTS API
- Cache successful narrations to reduce API dependency
- Return meaningful error responses to frontend
- Implement fallback behavior when service unavailable

**Validation Errors:**
- Validate all input data before processing
- Return 400 Bad Request with detailed validation messages
- Sanitize user input to prevent injection attacks

**Rate Limiting:**
- Implement rate limiting on API endpoints
- Return 429 Too Many Requests with retry-after header
- Apply stricter limits on expensive operations (voice narration)

### Error Logging Strategy

**Log Levels:**
- ERROR: System failures, unhandled exceptions
- WARN: Recoverable errors, deprecated API usage
- INFO: Normal operations, API requests
- DEBUG: Detailed diagnostic information

**Log Content:**
- Timestamp and request ID for tracing
- User context (anonymized)
- Error stack traces
- Request/response data (sanitized)

**Privacy Considerations:**
- Never log sensitive user data
- Sanitize error messages before displaying to users
- Implement log rotation and retention policies

## Testing Strategy

### Dual Testing Approach

The Lok Virasat platform requires both unit testing and property-based testing to ensure comprehensive correctness:

**Unit Tests** focus on:
- Specific examples of correct behavior
- Edge cases (empty product lists, missing images, network failures)
- Integration points between components
- Error conditions and error handling paths

**Property-Based Tests** focus on:
- Universal properties that hold for all inputs
- Comprehensive input coverage through randomization
- Invariants that must be maintained across operations
- Round-trip properties (data persistence, navigation)

Both testing approaches are complementary and necessary. Unit tests catch concrete bugs in specific scenarios, while property-based tests verify general correctness across a wide range of inputs.

### Property-Based Testing Configuration

**Testing Library:** We will use a property-based testing library appropriate for the chosen implementation language:
- JavaScript/TypeScript: fast-check
- Python: Hypothesis
- Java: jqwik
- Go: gopter

**Test Configuration:**
- Each property test must run a minimum of 100 iterations
- Use random seed for reproducibility
- Configure shrinking to find minimal failing examples
- Set appropriate timeouts for tests involving external services

**Test Tagging:**
Each property-based test must include a comment tag referencing the design document property:

```
// Feature: lok-virasat, Property 5: Search Result Matching
// For any search query, all returned results should have either a district name
// or product name that contains the query string (case-insensitive)
```

**Property Test Implementation:**
- Each correctness property listed above must be implemented as a single property-based test
- Tests should generate random valid inputs (districts, products, search queries)
- Tests should verify the property holds for all generated inputs
- Tests should fail with clear counterexamples when properties are violated

### Unit Testing Strategy

**Frontend Unit Tests:**
- Component rendering tests for each page component
- User interaction tests (clicks, form submissions)
- Routing and navigation tests
- Audio player control tests
- Error boundary tests

**Backend Unit Tests:**
- API endpoint tests with mock database
- Service layer tests with mock dependencies
- Data validation tests
- Error handling tests with simulated failures
- Authentication and authorization tests (if implemented)

**Integration Tests:**
- End-to-end user flows (homepage → district → product)
- Search functionality with real database
- Voice narration integration with mocked TTS API
- Database query performance tests

### Test Data Generation

**For Property-Based Tests:**
- Generate random districts with valid Indian state names
- Generate random products with varied descriptions
- Generate random search queries including edge cases (empty, special characters)
- Generate random viewport dimensions within valid ranges
- Generate random text for voice narration

**For Unit Tests:**
- Use fixed test fixtures for reproducibility
- Include edge cases: empty strings, very long strings, special characters
- Test with missing optional fields (images, cultural context)
- Test with invalid IDs and malformed data

### Testing Edge Cases

The following edge cases must be explicitly tested:

1. **Empty Product List** (Requirement 2.5): District with zero products
2. **Voice Narration Failure** (Requirement 5.6): TTS API returns error
3. **404 Not Found** (Requirement 10.1): Invalid district or product ID
4. **Network Errors** (Requirement 10.2): API request timeout or failure
5. **Data Load Failure** (Requirement 10.3): Database query fails

### Performance Testing

While not part of property-based testing, the following performance tests should be conducted:

- Load testing: Verify response times under concurrent users
- Database query optimization: Ensure queries complete within 3 seconds (Requirement 6.5)
- Voice narration caching: Verify cache hit rates and performance improvement
- Frontend bundle size: Ensure fast initial page load

### Continuous Integration

- Run all unit tests on every commit
- Run property-based tests on every pull request
- Run integration tests before deployment
- Monitor test coverage and maintain minimum 80% coverage
- Fail builds on test failures or coverage drops

## Artisan Registration Module Design

### Purpose and Scope

The Artisan Registration Module is designed to provide visibility and recognition to traditional craftspeople and cultural practitioners across India. This module serves as a facilitation platform, not a government authority or commercial marketplace.

**Key Principles:**
1. **Visibility First**: Primary goal is to showcase artisans and their work
2. **Non-Commercial**: No payment processing or transaction features
3. **Future Integration Ready**: Designed for potential linkage with government schemes and export programs
4. **Privacy Conscious**: Protects artisan contact information while enabling discovery
5. **Scalable**: Supports unlimited artisan registrations per district

### Registration Workflow

```
1. Artisan Discovery
   ↓
2. Access Registration Form (from navigation or district page)
   ↓
3. Fill Required Information
   - Name, District, Skill Type, Description
   - At least one contact method
   ↓
4. Optional Information
   - Years of experience, family tradition, workshop location
   - Upload work samples (images/videos)
   ↓
5. Review Platform Disclaimer
   - Visibility and recognition purpose
   - No commercial transactions
   - Future government/export linkage potential
   ↓
6. Submit Registration
   ↓
7. Backend Validation
   - Required fields check
   - Contact information validation
   - Data sanitization
   ↓
8. Database Storage
   - Status: 'pending' or 'published'
   ↓
9. Confirmation Message
   - Registration successful
   - Profile will be visible on platform
   - Future opportunities explained
   ↓
10. Profile Published
    - Appears on district page
    - Searchable by name/skill
    - Accessible via direct URL
```

### Data Privacy and Security

**Contact Information Handling:**
- Store contact details securely in database
- Display contact information only on artisan profile pages
- Implement rate limiting on profile views to prevent scraping
- Consider obfuscation (e.g., "Contact: 98XXX-XXXXX" with reveal button)
- Never expose contact details in search results or listings

**Data Protection:**
- Encrypt sensitive fields (phone, email) at rest
- Use HTTPS for all data transmission
- Implement CAPTCHA on registration form to prevent spam
- Log all access to artisan contact information
- Comply with data protection regulations (IT Act 2000, GDPR if applicable)

**Content Moderation:**
- Review submitted work media for appropriateness
- Validate descriptions for spam or inappropriate content
- Implement reporting mechanism for profile issues
- Maintain audit trail of profile changes

### Future Integration Capabilities

The platform is designed to facilitate future integration with:

**Government Schemes:**
- Export data in formats compatible with government databases
- Provide APIs for scheme eligibility verification
- Support bulk data exports for welfare program enrollment
- Examples: PM Vishwakarma Scheme, Handicrafts Board registrations

**Export Programs:**
- Generate artisan catalogs for export councils
- Provide skill-based filtering for international buyers
- Support certification status tracking (GI tags, quality marks)
- Integration with Export Promotion Councils

**Cultural Documentation:**
- Data exports for heritage documentation projects
- Integration with digital archives and museums
- Support for UNESCO intangible heritage initiatives
- Academic research data access (anonymized)

**Skill Development:**
- Identify training needs based on skill gaps
- Connect with skill development programs
- Track artisan skill progression over time
- Support apprenticeship matching

### Data Export Formats

The system supports exporting artisan data in multiple formats:

**CSV Export:**
```csv
artisan_id,name,district,state,skill_type,years_experience,contact_phone,contact_email,registration_date
uuid-1,Ram Kumar,Varanasi,Uttar Pradesh,Silk Weaving,25,98XXXXXXXX,ram@example.com,2024-01-15
```

**JSON Export:**
```json
{
  "artisans": [
    {
      "id": "uuid-1",
      "name": "Ram Kumar",
      "district": {
        "id": "district-uuid",
        "name": "Varanasi",
        "state": "Uttar Pradesh"
      },
      "skillType": "Silk Weaving",
      "description": "...",
      "yearsOfExperience": 25,
      "contactDetails": {
        "phone": "98XXXXXXXX",
        "email": "ram@example.com"
      },
      "registrationDate": "2024-01-15T10:30:00Z"
    }
  ],
  "exportDate": "2024-02-15T14:00:00Z",
  "totalCount": 1
}
```

**XML Export (for government systems):**
```xml
<artisans>
  <artisan id="uuid-1">
    <name>Ram Kumar</name>
    <district>Varanasi</district>
    <state>Uttar Pradesh</state>
    <skillType>Silk Weaving</skillType>
    <yearsOfExperience>25</yearsOfExperience>
    <contactPhone>98XXXXXXXX</contactPhone>
    <registrationDate>2024-01-15</registrationDate>
  </artisan>
</artisans>
```

### API Integration Points

For future government or institutional integration:

```
GET /api/artisans/export?format=csv&district=all&skillType=all
- Exports artisan data in specified format
- Requires authentication and authorization
- Rate limited to prevent abuse

POST /api/artisans/verify
- Verify artisan registration status
- Used by external systems to check if artisan is registered
- Request: { name, district, phone }
- Response: { registered: boolean, artisanId, registrationDate }

GET /api/artisans/statistics
- Aggregate statistics for policy planning
- Response: { totalArtisans, byDistrict, bySkillType, byState }
```

### Scalability Considerations

**Database Optimization:**
- Index on district_id, skill_type, and name for fast queries
- Full-text search index for description and skill fields
- Partition large tables by state or region if needed
- Implement caching for frequently accessed profiles

**Performance Targets:**
- Registration form submission: < 2 seconds
- Profile page load: < 1 second
- District artisan listing: < 1.5 seconds
- Search results: < 1 second
- Support 100,000+ artisan profiles without degradation

**Storage Planning:**
- Estimate 5KB per artisan profile (text data)
- Estimate 2MB per artisan for work media (images/videos)
- Plan for 100,000 artisans = 200GB media storage
- Use cloud storage (S3, Cloud Storage) for media files
- Implement CDN for fast media delivery

### Compliance and Legal Considerations

**Platform Disclaimers:**
- Clear statement that platform is not a government authority
- No guarantee of government scheme enrollment
- No commercial transaction processing
- No liability for contact information misuse
- Terms of service for artisan registration
- Privacy policy for data handling

**Artisan Consent:**
- Explicit consent for profile publication
- Consent for data sharing with government programs
- Right to update or remove profile
- Consent for contact information display

**Content Ownership:**
- Artisans retain ownership of submitted work media
- Platform has license to display for visibility purposes
- Clear attribution of work to artisan
- Mechanism to report copyright violations
