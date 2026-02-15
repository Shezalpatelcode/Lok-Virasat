# Implementation Plan: Lok Virasat

## Overview

This implementation plan breaks down the Lok Virasat platform into discrete coding tasks. The platform will be built using Python (FastAPI) for the backend API, PostgreSQL for the database, and React with TypeScript for the frontend. The implementation follows an incremental approach, building core functionality first, then adding features, and finally integrating voice narration.

## Tasks

- [ ] 1. Set up project structure and development environment
  - Create backend directory with Python virtual environment
  - Create frontend directory with React + TypeScript setup
  - Set up PostgreSQL database with Docker
  - Configure environment variables and configuration files
  - Initialize Git repository with .gitignore
  - Create README with setup instructions
  - _Requirements: All_

- [ ] 2. Implement database schema and models
  - [ ] 2.1 Create database migration for districts table
    - Write SQL migration with districts table schema
    - Include indexes for name and state columns
    - Add unique constraint on (name, state)
    - _Requirements: 6.1_
  
  - [ ] 2.2 Create database migration for products table
    - Write SQL migration with products table schema
    - Include foreign key to districts with cascade delete
    - Add indexes for district_id and name columns
    - Add full-text search index on name and description
    - _Requirements: 6.2_
  
  - [ ] 2.3 Create database migration for narration_cache table
    - Write SQL migration with narration_cache table schema
    - Add index on text_hash for cache lookups
    - _Requirements: 5.3_
  
  - [ ] 2.4 Implement Python SQLAlchemy models
    - Create District model class with all fields
    - Create Product model class with relationship to District
    - Create NarrationCache model class
    - Configure database connection and session management
    - _Requirements: 6.1, 6.2_
  
  - [ ]* 2.5 Write property test for data persistence
    - **Property 11: Data Persistence Round Trip**
    - **Validates: Requirements 6.1, 6.2**
    - Generate random districts and products, store them, retrieve them, verify all fields match

- [ ] 3. Implement backend API foundation
  - [ ] 3.1 Set up FastAPI application with routing
    - Create FastAPI app instance
    - Configure CORS middleware for frontend access
    - Set up API router structure
    - Implement health check endpoint
    - _Requirements: All backend requirements_
  
  - [ ] 3.2 Implement DistrictService with database operations
    - Write get_all_districts() method
    - Write get_district_by_id() method with products
    - Write get_district_products() method
    - Handle database errors gracefully
    - _Requirements: 2.2, 2.4_
  
  - [ ] 3.3 Implement ProductService with database operations
    - Write get_product_by_id() method
    - Write search_products() method with case-insensitive matching
    - Handle database errors gracefully
    - _Requirements: 3.1, 3.2, 3.3, 4.2_
  
  - [ ]* 3.4 Write unit tests for service layer
    - Test DistrictService methods with mock database
    - Test ProductService methods with mock database
    - Test error handling for database failures
    - _Requirements: 2.2, 2.4, 3.1, 3.2, 3.3_

- [ ] 4. Implement district and product API endpoints
  - [ ] 4.1 Create GET /api/districts endpoint
    - Implement endpoint handler calling DistrictService
    - Return JSON list of all districts
    - Handle errors with appropriate status codes
    - _Requirements: 2.2_
  
  - [ ] 4.2 Create GET /api/districts/:id endpoint
    - Implement endpoint handler with path parameter
    - Return district details with products array
    - Return 404 for non-existent districts
    - _Requirements: 2.2, 2.4, 10.1_
  
  - [ ] 4.3 Create GET /api/districts/:id/products endpoint
    - Implement endpoint handler returning products for district
    - Handle empty product lists gracefully
    - _Requirements: 2.2, 2.5_
  
  - [ ] 4.4 Create GET /api/products/:id endpoint
    - Implement endpoint handler returning product details
    - Include district information in response
    - Return 404 for non-existent products
    - _Requirements: 3.1, 3.2, 3.3, 10.1_
  
  - [ ]* 4.5 Write property test for district page product listing
    - **Property 2: District Page Product Listing Completeness**
    - **Validates: Requirements 2.2**
    - Generate random districts with random products, verify all products returned
  
  - [ ]* 4.6 Write property test for product page required fields
    - **Property 3: Product Page Required Fields**
    - **Validates: Requirements 3.2, 3.3**
    - Generate random products, verify all required fields present in response

- [ ] 5. Implement search functionality
  - [ ] 5.1 Create SearchService with unified search logic
    - Implement search() method querying districts and products
    - Use case-insensitive ILIKE queries
    - Return results with district context
    - _Requirements: 4.2, 4.3, 4.5_
  
  - [ ] 5.2 Create GET /api/search endpoint
    - Implement endpoint handler with query parameter
    - Call SearchService and return formatted results
    - Handle empty results gracefully
    - _Requirements: 4.2, 4.3, 4.4_
  
  - [ ]* 5.3 Write property test for search result matching
    - **Property 5: Search Result Matching**
    - **Validates: Requirements 4.2**
    - Generate random queries and data, verify all results contain query string
  
  - [ ]* 5.4 Write property test for case-insensitive search
    - **Property 7: Case-Insensitive Search Equivalence**
    - **Validates: Requirements 4.5**
    - Generate random queries, verify uppercase and lowercase return same results
  
  - [ ]* 5.5 Write unit test for empty search results
    - Test that searching with no matches returns empty array
    - Verify appropriate message is included
    - _Requirements: 4.4_

- [ ] 6. Checkpoint - Ensure backend tests pass
  - Run all backend unit tests and property tests
  - Verify API endpoints return correct responses
  - Test error handling with invalid inputs
  - Ask the user if questions arise

- [ ] 7. Implement voice narration service integration
  - [ ] 7.1 Set up external TTS API client
    - Choose TTS provider (Google Cloud TTS, AWS Polly, or Azure Speech)
    - Implement API client with authentication
    - Configure API credentials in environment variables
    - _Requirements: 5.3_
  
  - [ ] 7.2 Implement VoiceNarrationService
    - Write generate_narration() method calling TTS API
    - Implement text hashing for cache lookups
    - Implement cache storage and retrieval
    - Add retry logic for transient API failures
    - Handle API errors gracefully
    - _Requirements: 5.3, 5.6_
  
  - [ ] 7.3 Create POST /api/narration/generate endpoint
    - Implement endpoint handler accepting text and language
    - Check cache before calling TTS API
    - Return audio URL and duration
    - Handle TTS API failures with error responses
    - _Requirements: 5.3, 5.6_
  
  - [ ]* 7.4 Write property test for voice narration generation
    - **Property 9: Voice Narration Generation**
    - **Validates: Requirements 5.3**
    - Generate random text, verify audio is generated and playback starts
  
  - [ ]* 7.5 Write unit test for narration error handling
    - Test behavior when TTS API fails
    - Verify error message and retry option provided
    - _Requirements: 5.6_

- [ ] 8. Set up frontend React application
  - [ ] 8.1 Initialize React app with TypeScript and routing
    - Create React app with TypeScript template
    - Install and configure React Router
    - Set up API client with axios or fetch
    - Configure environment variables for API base URL
    - _Requirements: All frontend requirements_
  
  - [ ] 8.2 Create shared components and utilities
    - Create LoadingSpinner component
    - Create ErrorMessage component with retry button
    - Create API client utility with error handling
    - Create responsive layout wrapper component
    - _Requirements: 8.6, 10.2, 10.3, 7.1_
  
  - [ ] 8.3 Implement responsive CSS framework setup
    - Set up CSS modules or styled-components
    - Define breakpoints for mobile/tablet/desktop
    - Create responsive grid system
    - Define color palette with WCAG AA compliant contrast
    - _Requirements: 1.3, 7.1, 8.1_

- [ ] 9. Implement homepage component
  - [ ] 9.1 Create Homepage component with platform overview
    - Display platform mission and description
    - Implement responsive layout
    - Add navigation header
    - _Requirements: 1.1, 1.2, 1.3_
  
  - [ ] 9.2 Create district navigation interface
    - Implement dropdown or list of districts
    - Fetch districts from API on component mount
    - Handle loading and error states
    - Provide visual feedback on selection
    - _Requirements: 1.2, 1.4_
  
  - [ ]* 9.3 Write unit tests for homepage
    - Test that overview text is displayed
    - Test that navigation interface is rendered
    - Test loading and error states
    - _Requirements: 1.1, 1.2_

- [ ] 10. Implement district page component
  - [ ] 10.1 Create DistrictPage component
    - Fetch district data from API using route parameter
    - Display district name and description
    - Render list of products with links
    - Handle empty product list with appropriate message
    - Implement responsive layout
    - Add breadcrumb navigation to homepage
    - _Requirements: 2.2, 2.4, 2.5, 9.3_
  
  - [ ]* 10.2 Write property test for district page rendering
    - **Property 2: District Page Product Listing Completeness**
    - **Validates: Requirements 2.2**
    - Generate random districts with products, verify all products displayed
  
  - [ ]* 10.3 Write unit test for empty product list
    - Test district with zero products shows appropriate message
    - _Requirements: 2.5_

- [ ] 11. Implement product detail page component
  - [ ] 11.1 Create ProductDetailPage component
    - Fetch product data from API using route parameter
    - Display product name, description, and cultural context
    - Display associated district information
    - Render product images if available
    - Implement responsive layout
    - Add breadcrumb navigation to district page
    - _Requirements: 3.1, 3.2, 3.3, 3.5, 9.2_
  
  - [ ]* 11.2 Write property test for product navigation
    - **Property 4: Product Navigation Round Trip**
    - **Validates: Requirements 3.1**
    - Navigate from district to product and back, verify correct district
  
  - [ ]* 11.3 Write property test for product page fields
    - **Property 3: Product Page Required Fields**
    - **Validates: Requirements 3.2, 3.3**
    - Generate random products, verify all required fields displayed

- [ ] 12. Implement search component
  - [ ] 12.1 Create Search component with input and results
    - Create search input field accessible from all pages
    - Implement search on submit or debounced input
    - Display search results with district context
    - Handle empty results with message
    - Implement navigation to selected results
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.6_
  
  - [ ]* 12.2 Write property test for search result navigation
    - **Property 8: Search Result Navigation**
    - **Validates: Requirements 4.6**
    - Generate random search results, verify navigation to correct pages
  
  - [ ]* 12.3 Write property test for search result completeness
    - **Property 6: Search Result Completeness**
    - **Validates: Requirements 4.3**
    - Generate random results, verify item name and district name displayed

- [ ] 13. Implement audio player component for voice narration
  - [ ] 13.1 Create AudioPlayer component
    - Implement play, pause, stop controls
    - Display visual feedback for playback state
    - Handle audio loading and errors
    - Integrate with narration API endpoint
    - _Requirements: 5.3, 5.4, 5.5_
  
  - [ ] 13.2 Integrate AudioPlayer into district pages
    - Add narration button to district page
    - Pass district description to AudioPlayer
    - Handle narration errors with retry option
    - _Requirements: 5.1, 5.6_
  
  - [ ] 13.3 Integrate AudioPlayer into product pages
    - Add narration button to product detail page
    - Pass product description to AudioPlayer
    - Handle narration errors with retry option
    - _Requirements: 5.2, 5.6_
  
  - [ ]* 13.4 Write property test for playback visual feedback
    - **Property 10: Playback Visual Feedback**
    - **Validates: Requirements 5.5**
    - Verify visual indicators shown during playback
  
  - [ ]* 13.5 Write unit tests for audio player controls
    - Test play, pause, stop functionality
    - Test error handling and retry
    - _Requirements: 5.4, 5.6_

- [ ] 14. Implement navigation and routing
  - [ ] 14.1 Create navigation header component
    - Display consistent header across all pages
    - Include logo and main navigation links
    - Highlight active page in navigation
    - Implement responsive mobile menu
    - _Requirements: 9.1, 9.4_
  
  - [ ] 14.2 Configure React Router with all routes
    - Set up routes for homepage, district pages, product pages
    - Implement 404 page for invalid routes
    - Update browser URL on navigation
    - _Requirements: 9.5, 10.1_
  
  - [ ]* 14.3 Write property test for navigation header consistency
    - **Property 19: Navigation Header Consistency**
    - **Validates: Requirements 9.1**
    - Verify header present on all page types
  
  - [ ]* 14.4 Write property test for breadcrumb navigation
    - **Property 20: Breadcrumb Navigation Presence**
    - **Validates: Requirements 9.2, 9.3**
    - Verify navigation links present on product and district pages
  
  - [ ]* 14.5 Write property test for URL routing synchronization
    - **Property 22: URL Routing Synchronization**
    - **Validates: Requirements 9.5**
    - Verify browser URL updates on navigation

- [ ] 15. Implement responsive design and accessibility
  - [ ] 15.1 Apply responsive styles to all components
    - Test all pages at 320px, 768px, 1024px, 1920px widths
    - Adjust layouts for mobile, tablet, desktop
    - Ensure no horizontal scrolling
    - Scale images appropriately
    - _Requirements: 7.1, 7.5_
  
  - [ ] 15.2 Implement keyboard navigation support
    - Ensure all interactive elements are keyboard accessible
    - Add focus styles for keyboard navigation
    - Test tab order is logical
    - _Requirements: 8.4_
  
  - [ ] 15.3 Add accessibility attributes
    - Add alt text to images
    - Use semantic HTML with proper heading hierarchy
    - Add ARIA labels where needed
    - Ensure color contrast meets WCAG AA standards
    - _Requirements: 8.1, 8.2, 8.5_
  
  - [ ]* 15.4 Write property test for responsive layout
    - **Property 1: Responsive Layout Adaptation**
    - **Validates: Requirements 1.3, 3.4, 7.1**
    - Test rendering at random viewport widths, verify no horizontal scroll
  
  - [ ]* 15.5 Write property test for keyboard navigation
    - **Property 16: Keyboard Navigation Completeness**
    - **Validates: Requirements 8.4**
    - Verify all interactive elements keyboard accessible
  
  - [ ]* 15.6 Write property test for heading hierarchy
    - **Property 15: Heading Hierarchy Validity**
    - **Validates: Requirements 8.2**
    - Verify heading structure follows proper order
  
  - [ ]* 15.7 Write property test for contrast compliance
    - **Property 14: Typography Contrast Compliance**
    - **Validates: Requirements 8.1**
    - Verify text contrast meets WCAG AA standards

- [ ] 16. Implement error handling and user feedback
  - [ ] 16.1 Create 404 error page component
    - Display friendly 404 message
    - Provide navigation options to homepage and search
    - _Requirements: 10.1_
  
  - [ ] 16.2 Implement error boundaries in React
    - Wrap main app in error boundary
    - Display error message without breaking layout
    - Log errors for debugging
    - _Requirements: 10.3, 10.4_
  
  - [ ] 16.3 Add error handling to all API calls
    - Display error messages for network failures
    - Provide retry buttons for failed requests
    - Show loading indicators during requests
    - _Requirements: 10.2, 10.5_
  
  - [ ]* 16.4 Write property test for error logging
    - **Property 23: Error Logging Without Exposure**
    - **Validates: Requirements 10.4**
    - Verify errors logged with details but user messages sanitized
  
  - [ ]* 16.5 Write property test for actionable error feedback
    - **Property 24: Actionable Error Feedback**
    - **Validates: Requirements 10.5**
    - Verify error messages provide clear information
  
  - [ ]* 16.6 Write unit tests for error scenarios
    - Test 404 page for invalid IDs
    - Test network error handling
    - Test data load failures
    - _Requirements: 10.1, 10.2, 10.3_

- [ ] 17. Checkpoint - Ensure all frontend tests pass
  - Run all frontend unit tests and property tests
  - Test all user flows manually
  - Verify responsive design on different devices
  - Test accessibility with keyboard navigation
  - Ask the user if questions arise

- [ ] 18. Seed database with sample data
  - [ ] 18.1 Create database seeding script
    - Write Python script to populate districts table
    - Add sample districts from various Indian states
    - Add sample products for each district
    - Include diverse product types (crafts, skills, foods)
    - _Requirements: 2.1, 2.2, 6.1, 6.2_
  
  - [ ] 18.2 Run seeding script and verify data
    - Execute seeding script against database
    - Verify data appears correctly in API responses
    - Test search functionality with seeded data
    - _Requirements: All_

- [ ] 19. Integration testing and final polish
  - [ ]* 19.1 Write integration tests for complete user flows
    - Test homepage → district → product flow
    - Test search → result → detail flow
    - Test voice narration end-to-end
    - _Requirements: All_
  
  - [ ] 19.2 Optimize performance
    - Add database query optimization
    - Implement frontend code splitting
    - Add caching headers for static assets
    - Optimize images for web
    - _Requirements: 6.5_
  
  - [ ] 19.3 Final manual testing
    - Test on multiple browsers (Chrome, Firefox, Safari)
    - Test on mobile devices
    - Test with screen readers for accessibility
    - Verify all error scenarios handled gracefully
    - _Requirements: All_

- [ ] 20. Final checkpoint - Complete system verification
  - Run all tests (unit, property, integration)
  - Verify all requirements are met
  - Test deployment readiness
  - Document any known issues or limitations
  - Ask the user if questions arise

## Notes

- Tasks marked with `*` are optional testing tasks and can be skipped for faster MVP development
- Each task references specific requirements for traceability
- Property-based tests use Hypothesis (Python) and fast-check (TypeScript)
- Each property test should run minimum 100 iterations
- Checkpoints ensure incremental validation and provide opportunities for user feedback
- The implementation follows an incremental approach: backend foundation → API endpoints → frontend components → integration
- Voice narration is implemented last as it depends on external API and can be developed independently
