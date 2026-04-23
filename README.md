## Tubianosa

#### Framework: Lit + Vite + Tailwind CSS

#### Module: Alumni Document Request

#### Installation

To replicate and run this project follow the following steps using Windows Powershell:

```bash
winget install OpenJS.NodeJS.LTS
nvm install lts
nvm use lts
git clone https://github.com/JordanTubs/firstattempt2026_Tubianosa.git
cd AppdevAct15
npm install
npm run dev
```

#### Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

### AI Tools:

1. Chat GPT(plus)
2. Codex

### Prompt:
 
# ChatGpt prompt

make me a prompt so i can send it to codex and take note that I am going to use the framework Lit and the css as tailwind and now imagine that I am a 2nd year student andd I am going to make an ateneo alumni document request i have the screeshots ready for the application design in figma I want it be clean so that i can copy paste it in codex dont change any of the designs that i am going to send just make the UI as clean as possible as well as the flow of the app that I am going to send as well and make use of the framworks LIT and tailwind for the css (the first 8 screenshots that I sent is the almni page and the remaining screenshots that I am going to send is the staff page)

# Codex Prompt

You are building a **mobile-first Ateneo Alumni Document Request System** using **Lit** and **Tailwind CSS**.

I already have the Figma/screenshots and flow. Your job is to **recreate them faithfully** with clean code.

==================================================
CORE INSTRUCTIONS
==================================================

- Use **Lit** for all UI components
- Use **Tailwind CSS** for styling
- Build the app as a **clean, reusable, component-based frontend**
- Do **not redesign** the UI
- Do **not change** the flow, layout, labels, card structure, navigation, button hierarchy, screen order, or overall visual direction
- Match the screenshots as closely as possible
- Keep the code simple enough for a **2nd year student** to understand
- Use **mock data only**
- No backend required
- Use **frontend state only**
- Make the project organized and easy to maintain
- Make the app **mobile portrait optimized**
- Use a **blue and white visual style** matching the screenshots
- Keep rounded corners, shadows, spacing, alignment, and bottom navigation consistent with the design
- The first **8 screenshots** are the **Alumni flow**
- The remaining screenshots are the **Staff flow**

==================================================
EXPECTED OUTPUT
==================================================

Generate a complete Lit + Tailwind project with:

1. Proper project structure
2. Reusable components
3. Separate page/screen components
4. Mock data files
5. Working frontend-only navigation
6. Working filters and status updates for the staff side
7. Styling that closely matches the screenshots
8. Clear file-by-file code output

Also:
- Tell me which files to create
- Provide the full code for each file
- Make sure the project can run after copy-pasting
- Prefer a Vite + Lit setup if needed
- Keep icons simple and lightweight
- Use inline SVG or a lightweight icon approach if needed
- Avoid unnecessary dependencies

==================================================
PROJECT STRUCTURE
==================================================

Use this structure:

- src/
  - components/
    - app-header.ts
    - role-selector.ts
    - stat-card.ts
    - primary-button.ts
    - bottom-nav.ts
    - info-card.ts
    - document-card.ts
    - request-card.ts
    - tracker-timeline.ts
    - filter-tabs.ts
    - profile-summary.ts
  - pages/
    - login-page.ts
    - alumni-dashboard-page.ts
    - alumni-profile-page.ts
    - select-document-page.ts
    - schedule-appointment-page.ts
    - review-request-page.ts
    - order-tracker-page.ts
    - staff-dashboard-page.ts
    - staff-profile-page.ts
    - staff-management-page.ts
  - data/
    - documents.ts
    - requests.ts
    - users.ts
  - styles/
    - tailwind.css
  - app-root.ts
  - main.ts

Also include:
- package.json
- vite.config.ts
- tailwind.config.js
- postcss.config.js
- index.html
- tsconfig.json if needed

==================================================
GENERAL UI RULES
==================================================

- All screens should look like part of the same system
- Keep the layout narrow and mobile-sized
- Center the app in the viewport on desktop if needed
- Use a phone-like container feel if appropriate
- Preserve top headers and bottom navigation
- Preserve screen spacing similar to the screenshots
- Use clean white cards on light backgrounds
- Use strong royal blue for headers, primary buttons, and bottom nav
- Use soft shadows and rounded cards
- Use pill badges where shown
- Make text hierarchy match the screenshots as much as possible
- Keep buttons large and touch-friendly
- Keep form inputs simple, rounded, and clean

==================================================
APP STATE / NAVIGATION
==================================================

Use a simple app-level state in app-root.ts to manage:
- current page
- selected role
- selected document
- selected appointment date
- selected appointment time
- current logged-in user
- current requests list
- active staff filter

No router library required unless absolutely necessary.
Simple internal screen switching is fine.

Example page keys:
- login
- alumni-dashboard
- alumni-profile
- select-document
- schedule-appointment
- review-request
- order-tracker
- staff-dashboard
- staff-profile
- staff-management

==================================================
MOCK DATA
==================================================

Create mock data for:

ALUMNI USER:
- name: Ruvic Santos
- email: rvsantos@gmail.com
- studentId: 2022-012345
- accountType: Alumni Account
- role: alumni

STAFF USER:
- name: Admin Staff
- email: asdas@addu.edu.ph
- accountType: Staff Account
- role: staff

DOCUMENTS:
- Transcript of Records — ₱150 — Official academic records
- Diploma Copy — ₱200 — Certified true copy
- Certificate of Enrollment — ₱150 — Proof of enrollment
- Good Moral Certificate — ₱200 — Character certificate
- Other — no fixed price — Specify your document

REQUESTS:
Use sample staff/alumni requests based on the screenshots:
1. Transcript of Records
   - ref: REF-2026-001
   - user: John Doe
   - date: Mar 5, 2026
   - time: 10:00 AM
   - status: approved

2. Diploma Copy
   - ref: REF-2026-002
   - user: John Doe
   - date: Feb 28, 2026
   - time: 2:00 PM
   - status: ready

3. Good Moral Certificate
   - ref: REF-2026-003
   - user: Jane Smith
   - date: Mar 10, 2026
   - time: 11:00 AM
   - status: pending

ALUMNI TRACKER ORDER:
- order number: ALM-2026-0001
- document: Transcript (TOR)
- placed: Feb 22, 2026 - 10:30 AM
- estimate: March 1, 2026
- current status: processing

==================================================
SCREENS TO BUILD
==================================================

------------------------------------------
1. LOGIN PAGE
------------------------------------------

Create a login screen matching the screenshot:

Layout:
- Top blue header block with:
  - University Portal
  - Document Request System
- Large page title:
  - ALUMNI or STAFF depending on selected role
- Role selection cards:
  - Alumni
  - Staff
- Email input
- Password input
- Login button
- Forgot Password?
- Don’t have an account? Create Account

Behavior:
- Clicking Alumni sets role to alumni and page title to ALUMNI
- Clicking Staff sets role to staff and page title to STAFF
- Clicking Login:
  - if role is alumni → go to alumni dashboard
  - if role is staff → go to staff dashboard

------------------------------------------
2. ALUMNI DASHBOARD
------------------------------------------

Recreate the alumni dashboard exactly like the screenshot:

Sections:
- Blue welcome header
  - “Welcome Back!”
  - user name: Ruvic Santos
  - circular profile icon on the right
- Three stat cards:
  - Pending: 0
  - Approved: 1
  - Ready: 1
- Primary button:
  - Request Document
- Quick cards:
  - My Requests
    - subtitle: Track your Documents
  - Appointment Schedule
    - subtitle: View your Bookings
- “How it works” card with bullet-style text:
  - Select your required document
  - Schedule an appointment to avoid queues
  - Track your request status in real-time
  - Pick up when ready
- Bottom nav:
  - My Profile
  - Dashboard
  - History

Behavior:
- Request Document → go to select-document page
- My Requests → go to order-tracker page
- Appointment Schedule → go to schedule-appointment page
- My Profile nav → go to alumni-profile
- Dashboard nav → active
- History nav → go to order-tracker

------------------------------------------
3. ALUMNI PROFILE PAGE
------------------------------------------

Match the screenshot:

Sections:
- Top header with back arrow and title “My Profile”
- Avatar
- Name: Ruvic Santos
- Role badge: Alumni
- Divider
- Account Information:
  - Email
  - Student ID
  - Account Type
- Quick Information:
  - My Request row with chevron
- Logout button outlined in red
- Bottom navigation

Behavior:
- Back arrow → alumni dashboard
- My Request row → order tracker
- Logout → login page
- Bottom nav works

------------------------------------------
4. SELECT DOCUMENT PAGE
------------------------------------------

Match the screenshot:

Header:
- Back arrow
- Title: Select Document

Instruction text:
- Choose the document you need to request

Document cards:
- Transcript of Records — ₱150
- Diploma Copy — ₱200
- Certificate of Enrollment — ₱150
- Good Moral Certificate — ₱200
- Other — specify your document

Behavior:
- Cards are selectable
- Selected card visually highlights like the screenshot
- Continue to appointment button
- Continue button goes to schedule-appointment page only if a document is selected

Bottom nav should remain visible

------------------------------------------
5. SCHEDULE APPOINTMENT PAGE
------------------------------------------

Match the screenshot:

Header:
- Back arrow
- Title: Schedule Appointment

Content:
- Selected document summary card
- Date input
- Time input
- Appointment schedule preview card showing:
  - selected date
  - selected time
- Continue to Summary button

Behavior:
- Default mock values can be:
  - February 27, 2026
  - 9:00 AM
- Continue to Summary → review-request page
- Store selected date and time in app state
- Bottom nav visible

------------------------------------------
6. REVIEW REQUEST PAGE
------------------------------------------

Match the screenshot:

Header:
- Back arrow
- Title: Review Request

Content:
- Intro text: Please review your request details before submitting
- Document Details card
  - Document Type
  - Appointment Date
  - Appointment Time
- Payment Details card
  - Processing Fee
  - Total Amount
  - Payment Method: Pay at Cashier
- Important Notes panel
  - Bring a valid ID on your appointment
  - Payment will be collected at the cashier
  - Processing takes 3-5 business days
  - You’ll receive updates via email
- Submit Request button
- Back to edit details link

Behavior:
- Back arrow or edit link → go back to schedule appointment
- Submit Request → go to order tracker page
- Bottom nav visible if appropriate based on layout

------------------------------------------
7. ORDER TRACKER PAGE
------------------------------------------

Match the screenshot:

Header:
- Back arrow
- Title: Order Tracker
- Subtitle: Track your document request

Order summary card:
- Order #: ALM-2026-0001
- Status badge: Processing..
- Document: Transcript (TOR)
- Est. delivery: March 1, 2026

Vertical timeline:
1. Order Placed
   - Your request has been submitted
   - Feb 22, 2026 - 10:30 AM
2. Processing
   - Document is being prepared by the Registrar
   - In Progress...
3. Quality Check
   - muted/inactive
4. Out for Delivery
   - muted/inactive
5. Delivered
   - muted/inactive

Bottom nav:
- My Profile
- Dashboard
- History

Behavior:
- Back arrow → alumni dashboard
- Bottom nav works

------------------------------------------
8. STAFF DASHBOARD
------------------------------------------

Match screenshot:

Header:
- Welcome Back!
- Admin Staff
- profile icon

Stats:
- Pending: 1
- Approved: 1
- Ready: 1

Main button:
- Manage Requests

Info alert/banner:
- 1 pending request needs your attention

How it works card:
- Select your required document
- Schedule an appointment to avoid queues
- Track your request status in real-time
- Pick up when ready

Bottom nav:
- My Profile
- Dashboard
- Orders

Behavior:
- Manage Requests → staff-management
- My Profile → staff-profile
- Orders → staff-management
- Dashboard active

------------------------------------------
9. STAFF PROFILE PAGE
------------------------------------------

Match screenshot:

Sections:
- Top header with back arrow and title “My Profile”
- Avatar
- Name: Admin Staff
- Subtitle/badge: Registrar Staff
- Account Information card
  - Email
  - Account Type
- Logout button
- Bottom nav

Behavior:
- Back → staff dashboard
- Logout → login page

------------------------------------------
10. STAFF MANAGEMENT PAGE
------------------------------------------

This is the main staff workflow page.

Header:
- Back arrow
- Title: Staff Management
- Subtitle: Manage Document Requests

Top filter area:
- Filter by Status
- Tabs/buttons:
  - All
  - Pending
  - Approved
  - Rejected
  - Ready for Pickup

Stats summary card:
- Total: 3
- Pending: 1
- Approved: 1
- Ready: 1

Request card layouts based on screenshot:

A. Approved item:
- Transcript of Records
- Ref: REF-2026-001
- John Doe
- Mar 5, 2026
- 10:00 AM
- status badge: Approved
- green action button: Mark as Ready for Pickup

B. Ready item:
- Diploma Copy
- Ref: REF-2026-002
- John Doe
- Feb 28, 2026
- 2:00 PM
- status badge: Ready for Pickup
- pale green info area:
  - Ready for pickup - awaiting collection

C. Pending item:
- Good Moral Certificate
- Ref: REF-2026-003
- Jane Smith
- Mar 10, 2026
- 11:00 AM
- status badge: Pending
- two action buttons:
  - Approve
  - Reject

Behavior:
- Filter buttons update visible list
- All shows all request cards
- Pending shows only pending
- Approved shows only approved
- Rejected shows rejected items if any
- Ready for Pickup shows only ready items
- Empty filter states show:
  - “No requests found”

Actions:
- Approve → change pending request status to approved
- Reject → change pending request status to rejected
- Mark as Ready for Pickup → change approved request status to ready
- Counts update dynamically
- Filtered lists update instantly

Bottom nav:
- My Profile
- Dashboard
- Orders

Behavior:
- Back arrow → staff dashboard
- Bottom nav works

==================================================
COMPONENT REQUIREMENTS
==================================================

Build reusable Lit components for:

1. app-header
- supports title
- optional subtitle
- optional back button
- optional profile icon area
- blue header styling

2. role-selector
- two selectable cards
- Alumni and Staff
- highlight active role

3. stat-card
- icon area
- number
- label

4. primary-button
- large rounded blue button
- reusable label

5. bottom-nav
- three tabs
- icon + label
- active state
- emits navigation events

6. info-card
- reusable white card / how-it-works card

7. document-card
- reusable selectable document row
- title
- subtitle
- optional price
- selected state

8. request-card
- supports statuses:
  - pending
  - approved
  - rejected
  - ready
- conditionally shows action buttons
- emits action events

9. tracker-timeline
- renders vertical progress/timeline for alumni order tracker

10. filter-tabs
- reusable status tabs for staff management

11. profile-summary
- avatar
- name
- subtitle/badge

==================================================
STYLE NOTES
==================================================

Tailwind style direction:
- background: light gray/white
- primary blue close to screenshot
- white cards
- subtle shadow
- rounded-xl / rounded-2xl
- soft borders
- bottom navigation fixed or sticky at bottom of the phone layout
- consistent spacing
- readable text sizes
- muted secondary text
- badges:
  - pending = yellow
  - approved = blue
  - ready = green
  - rejected = red
- Use clean spacing instead of clutter

Try to visually preserve:
- top blue bars
- large primary buttons
- white content cards
- narrow portrait mobile composition
- card shadow softness
- form input shape
- button proportions

==================================================
IMPLEMENTATION NOTES
==================================================

- Use Lit reactive properties
- Keep component APIs simple
- Use event dispatching for child-to-parent actions
- Keep logic in page components or app-root
- Use arrays and filtering for staff request management
- Avoid overengineering
- Avoid external state libraries
- Avoid routing libraries
- Keep everything understandable

==================================================
DELIVERABLE FORMAT
==================================================

Please output:

1. Full list of files to create
2. Full code for each file
3. Any setup commands needed
4. A short note on how to run the project

FINAL REMINDER:
- Recreate the screenshots faithfully
- Do not redesign
- Do not remove screens
- Do not simplify the flow
- Use Lit + Tailwind
- Keep it clean, reusable, and student-friendly

#### ACTIVITY 15 Prompt

Imagine that I am a college student. Using my assigned framework only, help me turn my existing web project into a proper Progressive Web App (PWA). Use the screenshot as the guide for the required vibe coding process and walk me through it step by step in a simple, student-friendly way.

I want you to guide me through the full PWA requirements checklist, specifically:
1. Generating a valid manifest.json with university branding
2. Registering a service worker
3. Implementing caching strategies so the app loads faster and works offline
4. Managing the app icons using the assets provided in the branding kit

Please do the following:
- Use the framework already assigned to my project
- Do not switch to another framework
- Work with my existing project instead of replacing everything
- Keep the implementation clean, simple, and easy to understand
- Explain each step like I am a college student learning the process
- Tell me exactly what files need to be added or edited
- Explain what each file and code section does
- Make sure the final project is runnable and suitable for student submission

Help me in a vibe coding style, meaning:
- guide me conversationally step by step
- check what my current project already has
- identify what is missing for PWA compliance
- then implement each missing part one by one

Make sure the final solution includes:
- a valid manifest.json using university branding
- a properly registered service worker
- caching strategies for faster loading and offline support
- proper app icons based on the branding kit assets

When you respond, organize your answer like this:
1. Project check / what already exists
2. Missing PWA requirements
3. Files to add or edit
4. Code for each file
5. Explanation of what each part does
6. Final testing steps to confirm the app works as a PWA

Keep everything practical, minimal, and beginner-friendly.

#### Errors Fixed Manually

1. Fixed README screenshot rendering because the image markdown was inside a code block, so GitHub showed raw text instead of actual images.
2. Corrected screenshot file paths in the README because some filenames did not match the real image files in the repository.
3. Updated screenshot labels and spacing in the README so the displayed images matched the correct screen names and order.
4. Cleaned the git repository by removing generated files like `node_modules` and `dist` from tracking and adding a `.gitignore`.
5. Adjusted the app layout from a strict mobile phone frame into a more web-style responsive layout while keeping the original flow and visual style.

#### Screenshots

**Login Page | Alumni Dashboard | Alumni Profile**

<p>
  <img src="./image-13.png" alt="Login Page" width="250" />
  <img src="./image-14.png" alt="Alumni Dashboard" width="250" />
  <img src="./image-15.png" alt="Alumni Profile" width="250" />
</p>

**Select Document | Schedule Appointment | Review Request**

<p>
  <img src="./image-16.png" alt="Select Document" width="250" />
  <img src="./image-17.png" alt="Schedule Appointment" width="250" />
  <img src="./image-18.png" alt="Review Request" width="250" />
</p>

**Order Tracker | Staff Login | Staff Dashboard**

<p>
  <img src="./image-19.png" alt="Order Tracker" width="250" />
  <img src="./image-20.png" alt="Staff Login" width="250" />
  <img src="./image-21.png" alt="Staff Dashboard" width="250" />
</p>

**Staff Profile | Staff Management**

<p>
  <img src="./image-22.png" alt="Staff Profile" width="250" />
  <img src="./image-23.png" alt="Staff Management" width="250" />
</p>
