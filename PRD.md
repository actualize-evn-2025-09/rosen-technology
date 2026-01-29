# Rosen Technology - Patient Intake Form
## Product Requirements Document

**Version:** 1.0  
**Date:** January 29, 2026  
**Client:** Rosen Technology

---

## Executive Summary

Rosen Technology needs a new patient intake form system to replace their existing site, which has issues with:
1. **Saving information** - Data not reliably persisting
2. **Site accessibility** - Users having trouble getting on the site

This proof of concept will demonstrate a reliable, mobile-friendly patient intake form that addresses these pain points with a modern, purple & gold branded experience.

---

## Guiding Principles

### 1. Mobile-First, Responsive Always
Every feature must work on mobile from day one. Healthcare intake forms are often filled out on phones in waiting rooms.

### 2. Reliability Over Features
The #1 complaint is data not saving. We prioritize rock-solid data persistence over fancy features.

### 3. Ease of Use
Patients should be able to complete the form without instructions. Clear progress, simple inputs, no confusion.

### 4. HIPAA-Mindful Design
While full HIPAA compliance requires organizational policies, we design with PHI security in mind from the start.

---

## Business Information

### Company Details
| Field | Value |
|-------|-------|
| Company Name | Rosen Technology |
| Primary Colors | Purple & Gold |
| Logo | ✅ Created - `/frontend/public/logo.svg` |

### Branding
| Element | Value | Hex |
|---------|-------|-----|
| Primary Purple | Deep Purple | #7C3AED |
| Primary Purple (hover) | Darker Purple | #6D28D9 |
| Secondary Gold | Warm Gold | #F59E0B |
| Secondary Gold (hover) | Darker Gold | #D97706 |
| Background | Soft White | #FAFAFA |
| Card Background | White | #FFFFFF |
| Text Primary | Slate 900 | #0F172A |
| Text Secondary | Slate 500 | #64748B |
| Border | Slate 200 | #E2E8F0 |
| Success | Emerald | #10B981 |
| Error | Red | #EF4444 |

### Domain
- **Production:** rosen-technology.com
- **Email:** noreply@rosen-technology.com (for future email setup)

---

## Technical Architecture

### Overview
```
Development:
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   localhost     │     │   localhost     │     │   localhost     │
│   :5173         │────▶│   :3000         │────▶│   PostgreSQL    │
│   React/Vite    │     │   Rails API     │     │   (local)       │
└─────────────────┘     └─────────────────┘     └─────────────────┘

Production:
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│     Netlify     │     │     Render      │     │      Neon       │
│   (Frontend)    │────▶│   (Backend)     │────▶│   (Database)    │
│   React/Vite    │     │   Rails API     │     │   PostgreSQL    │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

### Tech Stack
| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | React + Vite + TypeScript | Patient intake form UI |
| Styling | Tailwind CSS | Responsive, branded UI |
| Backend | Rails 7+ API mode | Data persistence, API |
| Database (Dev) | PostgreSQL (local) | Local development |
| Database (Prod) | PostgreSQL (Neon) | Production data storage |
| Auth | Clerk (Admin only) | Staff portal authentication |
| File Storage | AWS S3 | Document uploads (post-POC) |
| Hosting | Netlify + Render | Frontend + Backend hosting |

### Key Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| Public intake form | Patients don't need accounts to submit forms |
| Admin-only auth | Only staff need to log in to view submissions |
| Server-side validation | Ensure data integrity, don't trust client |
| Auto-save drafts | Prevent data loss (addresses client pain point) |

---

## User Roles

| Role | Description | Access |
|------|-------------|--------|
| Patient | Public user filling out intake form | Submit intake form only |
| Staff | Rosen Technology employee | View/manage submissions |
| Admin | System administrator | Full access + user management |

### Permission Matrix
| Feature | Patient | Staff | Admin |
|---------|---------|-------|-------|
| Submit intake form | ✅ | ✅ | ✅ |
| View own submission | ✅ (confirmation page) | - | - |
| View all submissions | ❌ | ✅ | ✅ |
| Export submissions | ❌ | ✅ | ✅ |
| Manage users | ❌ | ❌ | ✅ |

---

## Feature Specifications

### 1. Patient Intake Form (Public)

**Purpose:** Allow patients to submit their information online, reliably.

**Form Sections:**

#### Section 1: Personal Information
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| First Name | Text | ✅ | |
| Last Name | Text | ✅ | |
| Date of Birth | Date | ✅ | Date picker |
| Gender | Select | ✅ | Male/Female/Other/Prefer not to say |
| Email | Email | ✅ | For confirmation |
| Phone | Phone | ✅ | Primary contact |
| Preferred Contact | Select | ✅ | Phone/Email/Text |

#### Section 2: Address Information
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Street Address | Text | ✅ | |
| Address Line 2 | Text | | Apt, Suite, etc. |
| City | Text | ✅ | |
| State | Select | ✅ | Dropdown |
| ZIP Code | Text | ✅ | 5 or 9 digit |

#### Section 3: Insurance Information
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Has Insurance | Boolean | ✅ | Yes/No toggle |
| Insurance Provider | Text | Conditional | If has insurance |
| Policy Number | Text | Conditional | If has insurance |
| Group Number | Text | | Optional |
| Policy Holder Name | Text | Conditional | If different from patient |
| Relationship to Patient | Select | Conditional | Self/Spouse/Parent/Other |

#### Section 4: Medical History
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Current Medications | Textarea | | List current meds |
| Allergies | Textarea | | Drug/food allergies |
| Medical Conditions | Checkbox Group | | Common conditions |
| Previous Surgeries | Textarea | | |
| Primary Care Physician | Text | | Doctor's name |

#### Section 5: Reason for Visit
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Reason for Visit | Textarea | ✅ | Primary complaint |
| Symptom Duration | Select | | How long experiencing |
| Pain Level | Slider | | 1-10 scale if applicable |
| Additional Notes | Textarea | | |

#### Section 6: Emergency Contact
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Emergency Contact Name | Text | ✅ | |
| Relationship | Select | ✅ | Spouse/Parent/Sibling/Friend/Other |
| Emergency Phone | Phone | ✅ | |

#### Section 7: Consent & Authorization
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Consent to Treatment | Checkbox | ✅ | Must check to proceed |
| Privacy Policy Agreement | Checkbox | ✅ | Must check to proceed |
| Electronic Signature | Text | ✅ | Type full name |
| Signature Date | Auto | ✅ | Auto-populated |

**User Flow:**
1. Patient lands on intake form page
2. Progress bar shows current section
3. Patient fills out each section
4. Form auto-saves draft to localStorage
5. Patient clicks "Submit"
6. Server validates and saves
7. Confirmation page with reference number
8. Email confirmation sent to patient

**Error Handling:**
- Inline validation on each field
- Clear error messages
- Cannot proceed to next section with errors
- Network error → Show retry button, preserve data
- Server error → Log error, show friendly message

---

### 2. Admin Dashboard (Authenticated)

**Purpose:** Allow staff to view and manage patient intake submissions.

**Features:**

#### Submissions List View
| Feature | Description |
|---------|-------------|
| Table of submissions | Sortable by date, name, status |
| Search | Search by name, email, phone |
| Filter | By status (New, Reviewed, Archived) |
| Pagination | 25 per page |

#### Submission Detail View
| Feature | Description |
|---------|-------------|
| All form data | Read-only display of submission |
| Status management | Change status |
| Notes | Add internal notes |
| Print/Export | PDF export option |

#### Submission Statuses
| Status | Description | Color |
|--------|-------------|-------|
| New | Just submitted | 🟣 Purple |
| Reviewed | Staff has viewed | 🟡 Gold |
| Archived | Completed/Filed | Gray |

---

### 3. Kiosk Mode (Optional - Phase 2)

**Purpose:** In-office tablet mode for patients to fill out forms on-site.

**Features:**
- Hides browser navigation
- Auto-resets after submission
- Larger touch targets
- Offline capability (sync when online)

---

## Database Schema

### Tables

#### patients
| Column | Type | Notes |
|--------|------|-------|
| id | SERIAL | Primary key |
| reference_number | VARCHAR | Unique, human-readable (RT-20260129-001) |
| first_name | VARCHAR | |
| last_name | VARCHAR | |
| date_of_birth | DATE | |
| gender | VARCHAR | |
| email | VARCHAR | |
| phone | VARCHAR | |
| preferred_contact | VARCHAR | phone/email/text |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

#### patient_addresses
| Column | Type | Notes |
|--------|------|-------|
| id | SERIAL | Primary key |
| patient_id | INTEGER | FK → patients |
| street_address | VARCHAR | |
| address_line_2 | VARCHAR | |
| city | VARCHAR | |
| state | VARCHAR | |
| zip_code | VARCHAR | |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

#### patient_insurance
| Column | Type | Notes |
|--------|------|-------|
| id | SERIAL | Primary key |
| patient_id | INTEGER | FK → patients |
| has_insurance | BOOLEAN | |
| provider | VARCHAR | |
| policy_number | VARCHAR | |
| group_number | VARCHAR | |
| policy_holder_name | VARCHAR | |
| relationship_to_patient | VARCHAR | |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

#### patient_medical_history
| Column | Type | Notes |
|--------|------|-------|
| id | SERIAL | Primary key |
| patient_id | INTEGER | FK → patients |
| current_medications | TEXT | |
| allergies | TEXT | |
| medical_conditions | TEXT | JSON array |
| previous_surgeries | TEXT | |
| primary_care_physician | VARCHAR | |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

#### intake_submissions
| Column | Type | Notes |
|--------|------|-------|
| id | SERIAL | Primary key |
| patient_id | INTEGER | FK → patients |
| reason_for_visit | TEXT | |
| symptom_duration | VARCHAR | |
| pain_level | INTEGER | 1-10 |
| additional_notes | TEXT | |
| emergency_contact_name | VARCHAR | |
| emergency_contact_relationship | VARCHAR | |
| emergency_contact_phone | VARCHAR | |
| consent_to_treatment | BOOLEAN | |
| privacy_agreement | BOOLEAN | |
| electronic_signature | VARCHAR | |
| signature_date | TIMESTAMP | |
| status | VARCHAR | new/reviewed/archived |
| submitted_at | TIMESTAMP | |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

#### submission_notes (Admin internal notes)
| Column | Type | Notes |
|--------|------|-------|
| id | SERIAL | Primary key |
| intake_submission_id | INTEGER | FK → intake_submissions |
| user_id | INTEGER | FK → users (staff who added) |
| note | TEXT | |
| created_at | TIMESTAMP | |

#### users (Staff/Admin)
| Column | Type | Notes |
|--------|------|-------|
| id | SERIAL | Primary key |
| clerk_id | VARCHAR | Unique, from Clerk |
| email | VARCHAR | Unique |
| first_name | VARCHAR | |
| last_name | VARCHAR | |
| role | VARCHAR | admin/staff |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

### Relationships
- patients → has_one patient_address
- patients → has_one patient_insurance
- patients → has_one patient_medical_history
- patients → has_many intake_submissions
- intake_submissions → has_many submission_notes
- submission_notes → belongs_to user

---

## Phase Roadmap

| Phase | Focus | Timeline |
|-------|-------|----------|
| 1 | Foundation & Setup | Week 1 |
| 2 | Patient Intake Form | Week 2 |
| 3 | Admin Dashboard | Week 3 |
| 4 | Polish & Deploy | Week 4 |

### Phase 1: Foundation (Week 1)
- Project scaffolding (React + Rails)
- Database setup (local PostgreSQL for dev, Neon for production)
- Basic deployment (Netlify + Render)
- Clerk authentication setup (admin only)
- Branding/theming (purple & gold)

### Phase 2: Patient Intake Form (Week 2)
- Multi-step form wizard
- All form sections
- Validation (client + server)
- Auto-save to localStorage
- Submit flow
- Confirmation page
- Email confirmation

### Phase 3: Admin Dashboard (Week 3)
- Protected admin routes
- Submissions list view
- Submission detail view
- Status management
- Search/filter
- Notes system
- Export functionality

### Phase 4: Polish & Deploy (Week 4)
- Mobile testing & optimization
- Accessibility review
- Performance optimization
- Final branding touches
- Production deployment
- Client handoff

---

## Resolved Questions

| Item | Status | Decision |
|------|--------|----------|
| Logo file | ✅ Resolved | Created custom SVG logo |
| Exact purple hex code | ✅ Resolved | #7C3AED (modern, clean purple) |
| Exact gold hex code | ✅ Resolved | #F59E0B (warm amber gold) |
| Domain name | ✅ Resolved | rosen-technology.com |
| Email domain for sending | ✅ Resolved | noreply@rosen-technology.com |
| Document uploads needed? | ✅ Resolved | Yes, but post-POC phase |
| Specific medical conditions list | ✅ Resolved | Standard common conditions |
| Integration with existing systems? | ✅ Resolved | No current integrations |
| Multi-location support? | ⏳ TBD | Not addressed yet |

---

## Testing Requirements

### Critical User Flows (E2E Coverage)
| Flow | Priority | Notes |
|------|----------|-------|
| Complete intake form submission | P0 | Core functionality |
| Form validation errors | P0 | Data integrity |
| Admin login → view submissions | P0 | Staff access |
| Status change workflow | P1 | Submission management |

### Test Accounts
| Email | Role | Purpose |
|-------|------|---------|
| test-admin@rosentechnology.com | Admin | Full access testing |
| test-staff@rosentechnology.com | Staff | Staff-level testing |

---

## Final Color Palette

Modern, clean purple & gold theme:

| Element | Color | Hex | Tailwind |
|---------|-------|-----|----------|
| Primary Purple | Violet 600 | #7C3AED | `violet-600` |
| Primary Purple (hover) | Violet 700 | #6D28D9 | `violet-700` |
| Primary Purple (light) | Violet 50 | #F5F3FF | `violet-50` |
| Secondary Gold | Amber 500 | #F59E0B | `amber-500` |
| Secondary Gold (hover) | Amber 600 | #D97706 | `amber-600` |
| Background | Slate 50 | #F8FAFC | `slate-50` |
| Card Background | White | #FFFFFF | `white` |
| Text Primary | Slate 900 | #0F172A | `slate-900` |
| Text Secondary | Slate 500 | #64748B | `slate-500` |
| Border | Slate 200 | #E2E8F0 | `slate-200` |
| Success | Emerald 500 | #10B981 | `emerald-500` |
| Error | Red 500 | #EF4444 | `red-500` |

---

## Success Criteria for POC

| Criteria | Measurement |
|----------|-------------|
| Form submission success rate | > 99% (no data loss) |
| Mobile usability | Works on iPhone, Android |
| Page load time | < 3 seconds |
| Admin can view all submissions | 100% functionality |
| Client approves design | Sign-off on branding |

---

## Out of Scope for POC

- Full HIPAA compliance documentation
- EHR/EMR integrations
- Appointment scheduling
- Patient portal (returning patients)
- Multi-language support
- SMS notifications
- Advanced reporting/analytics

These can be added in future phases based on client feedback.

---

*Last updated: January 29, 2026*
