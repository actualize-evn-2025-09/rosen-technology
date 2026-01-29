# Rosen Technology - Build Plan

## Current Status

**Last Updated:** January 29, 2026

| Phase | Status | Notes |
|-------|--------|-------|
| Phase 1 | 🟡 In Progress | Foundation & Setup - Core complete |
| Phase 2 | ⬜ Not Started | Patient Intake Form |
| Phase 3 | ⬜ Not Started | Admin Dashboard |
| Phase 4 | ⬜ Not Started | Polish & Deploy |

### URLs
- **Production Frontend:** TBD (Netlify)
- **Production Backend:** TBD (Render)
- **Local Frontend:** http://localhost:5175 (or next available port)
- **Local Backend:** http://localhost:3000

---

## Phase 1: Foundation & Setup

### 1.1 Project Scaffolding
- [x] Create `frontend/` directory with Vite + React + TypeScript
- [x] Create `backend/` directory with Rails API
- [x] Set up Tailwind CSS with purple/gold theme
- [x] Configure CORS for frontend ↔ backend
- [ ] Create `.env.example` files for both

### 1.2 Database Setup
- [x] Configure database.yml for local PostgreSQL (development)
- [ ] Create Neon database project (production)
- [x] Create initial migrations (users, patients, submissions)
- [x] Test database connection

### 1.3 Backend Foundation
- [x] Set up API versioning (Api::V1)
- [x] Create base controller with error handling
- [x] Set up model validations
- [ ] Create seed file with test data

### 1.4 Authentication (Admin Only)
- [ ] Set up Clerk account with dev app
- [ ] Install Clerk SDK in frontend
- [ ] Create AuthContext with conditional ClerkProvider
- [x] Create ClerkAuth service in backend
- [x] Create users table with clerk_id, role
- [ ] Test JWT verification flow

### 1.5 Deployment Setup
- [ ] Deploy frontend to Netlify (with `_redirects`)
- [ ] Deploy backend to Render
- [ ] Configure environment variables on both
- [ ] Test deployed health check endpoints

### 1.6 Branding & Theming
- [x] Configure Tailwind with purple/gold color palette
- [ ] Create reusable UI components (Button, Input, Card)
- [x] Set up base layout components
- [x] Created Rosen Technology SVG logo

---

## Phase 2: Patient Intake Form

### 2.1 Form Infrastructure
- [ ] Create IntakeForm page with multi-step wizard
- [ ] Build step indicator/progress bar component
- [ ] Implement localStorage auto-save for draft
- [ ] Create form navigation (Next, Previous, Submit)

### 2.2 Section 1: Personal Information
- [ ] First Name field with validation
- [ ] Last Name field with validation
- [ ] Date of Birth with date picker
- [ ] Gender dropdown
- [ ] Email with format validation
- [ ] Phone with format validation
- [ ] Preferred Contact method dropdown

### 2.3 Section 2: Address Information
- [ ] Street Address field
- [ ] Address Line 2 (optional)
- [ ] City field
- [ ] State dropdown (all 50 states)
- [ ] ZIP code with format validation

### 2.4 Section 3: Insurance Information
- [ ] Has Insurance toggle (Yes/No)
- [ ] Conditional fields when Yes:
  - [ ] Insurance Provider
  - [ ] Policy Number
  - [ ] Group Number (optional)
  - [ ] Policy Holder Name (if different)
  - [ ] Relationship to Patient dropdown

### 2.5 Section 4: Medical History
- [ ] Current Medications textarea
- [ ] Allergies textarea
- [ ] Medical Conditions checkbox group
- [ ] Previous Surgeries textarea
- [ ] Primary Care Physician field

### 2.6 Section 5: Reason for Visit
- [ ] Reason for Visit textarea (required)
- [ ] Symptom Duration dropdown
- [ ] Pain Level slider (1-10)
- [ ] Additional Notes textarea

### 2.7 Section 6: Emergency Contact
- [ ] Emergency Contact Name
- [ ] Relationship dropdown
- [ ] Emergency Phone with validation

### 2.8 Section 7: Consent & Authorization
- [ ] Consent to Treatment checkbox with text
- [ ] Privacy Policy Agreement checkbox with text
- [ ] Electronic Signature text input
- [ ] Auto-populated signature date
- [ ] Submit button (disabled until all required checked)

### 2.9 Submission Flow
- [ ] Create intake_submissions API endpoint
- [ ] Server-side validation of all fields
- [ ] Generate unique reference number (RT-YYYYMMDD-XXX)
- [ ] Save all related records (patient, address, insurance, history, submission)
- [ ] Return confirmation with reference number

### 2.10 Confirmation Page
- [ ] Thank you message
- [ ] Display reference number
- [ ] "What happens next" instructions
- [ ] Clear localStorage draft on success

### 2.11 Email Confirmation (Optional for POC)
- [ ] Set up Resend with domain verification
- [ ] Create confirmation email template
- [ ] Send email on successful submission

---

## Phase 3: Admin Dashboard

### 3.1 Protected Routes
- [ ] Create ProtectedRoute component
- [ ] Create ClerkProtectedContent for backend verification
- [ ] Admin layout with navigation
- [ ] Redirect non-authenticated users to login

### 3.2 Dashboard Home
- [ ] Summary statistics (New, Reviewed, Total)
- [ ] Recent submissions list (last 5)
- [ ] Quick links to common actions

### 3.3 Submissions List View
- [ ] Table component with columns:
  - [ ] Reference Number
  - [ ] Patient Name
  - [ ] Submitted Date
  - [ ] Status (badge)
  - [ ] Actions (View)
- [ ] Pagination (25 per page)
- [ ] Sort by date (newest first default)
- [ ] Search by name, email, phone
- [ ] Filter by status

### 3.4 Submission Detail View
- [ ] Display all patient information (read-only)
- [ ] Personal Information section
- [ ] Address section
- [ ] Insurance section
- [ ] Medical History section
- [ ] Reason for Visit section
- [ ] Emergency Contact section
- [ ] Consent information section

### 3.5 Status Management
- [ ] Status dropdown/buttons (New → Reviewed → Archived)
- [ ] API endpoint to update status
- [ ] Visual status indicator

### 3.6 Internal Notes
- [ ] Notes section on submission detail
- [ ] Add note form (textarea + submit)
- [ ] List of existing notes with author and timestamp
- [ ] API endpoints for CRUD notes

### 3.7 Export Functionality
- [ ] Export single submission as PDF
- [ ] Export list as CSV (all or filtered)

---

## Phase 4: Polish & Deploy

### 4.1 Mobile Optimization
- [ ] Test all form sections on mobile
- [ ] Ensure touch targets are 44x44px minimum
- [ ] Test on iPhone Safari
- [ ] Test on Android Chrome
- [ ] Fix any responsive issues

### 4.2 Accessibility
- [ ] All form fields have labels
- [ ] Error messages associated with inputs
- [ ] Keyboard navigation works
- [ ] Color contrast meets WCAG AA

### 4.3 Performance
- [ ] Lazy load admin dashboard components
- [ ] Optimize images (if any)
- [ ] Test lighthouse score
- [ ] API response times < 500ms

### 4.4 Error Handling
- [ ] Network error recovery (retry button)
- [ ] Friendly error messages for users
- [ ] Error logging for debugging
- [ ] 404 page

### 4.5 Production Deployment
- [ ] Set up production Clerk app
- [ ] Update environment variables for production
- [ ] Final deploy to Netlify + Render
- [ ] Verify all functionality in production
- [ ] Set up custom domain (if available)

### 4.6 Documentation & Handoff
- [ ] Update README with setup instructions
- [ ] Document environment variables
- [ ] Create admin user guide
- [ ] Client walkthrough/demo

---

## Timeline Summary

| Phase | Focus | Duration |
|-------|-------|----------|
| 1 | Foundation & Setup | Week 1 |
| 2 | Patient Intake Form | Week 2 |
| 3 | Admin Dashboard | Week 3 |
| 4 | Polish & Deploy | Week 4 |

**Total:** 4 weeks for full POC

---

## Quick Start Commands

```bash
# Frontend
cd frontend
npm install
npm run dev

# Backend  
cd backend
bundle install
rails db:create db:migrate db:seed
rails server

# Deploy
# Frontend auto-deploys on GitHub push (Netlify)
# Backend: git push to trigger Render deploy
```

---

## Dependencies to Install

### Frontend
```bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install @clerk/clerk-react axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Backend
```ruby
# Gemfile additions
gem 'jwt'
gem 'httparty'
gem 'rack-cors'
gem 'resend' # if using email
```

---

*Last updated: January 29, 2026*
