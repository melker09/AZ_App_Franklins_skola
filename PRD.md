# Pill Pal - Product Requirements Document

> A Swedish health application for medication reminders, symptom tracking, and AI-assisted health questions.

## Project Overview

Pill Pal is a health management web application utilizing a **client-server architecture**. It consists of a responsive frontend built with **React** and a high-performance backend built with **FastAPI**. The MVP focuses on a single-session experience (no login) to help users manage medications via their browser and interact with an AI health assistant.

---

## User Personas

### Problem Statement
Nova and Bertil suffer from vitamin Å deficiency, causing forgetfulness and fatigue. They need a system that is instantly accessible via a browser to bridge the gap between high-tech features and low-tech accessibility.

### Persona 1: Nova - The Active Student
**Needs:** Instant logging on a mobile-responsive web design.
**Solution:** A fast **React** frontend optimized for mobile browsers, allowing her to check her schedule and log symptoms quickly between activities.

### Persona 2: Bertil - The Retired Train Driver
**Needs:** Simplicity and no technical hurdles (like password management).
**Solution:** A high-contrast web UI that he can simply bookmark. Since **Authentication is not required for MVP**, Bertil can start using the app immediately without the anxiety of creating accounts.

---

## Technical Architecture

### Frontend (Web)
- **Framework:** **React** (Vite)
- **Styling:** Tailwind CSS (for high-contrast accessibility and rapid UI development)
- **Key Features:**
    - **Browser Notifications:** Basic Web Push/Notification API for dose reminders.
    - **TanStack Query:** For fetching and caching data from the FastAPI backend.
    - **React Router:** For navigation between Home, Logs, and AI Chat.

### Backend (Server)
- **Framework:** **FastAPI** (Python)
- **Database:** SQLite (SQLAlchemy ORM) for central storage of dosages and logs.
- **AI Integration:** Secure server-side processing of Google Gemini AI requests.
- **Validation:** Pydantic for data integrity.

---

## Core Features & Requirements (MVP)

### Level 1: MVP Features

#### 1. Medication Management (High Priority)
- **Requirement:** Users can create, read, update, and delete (CRUD) medication schedules.
- **Implementation:** Data is stored in the FastAPI backend. The React app fetches this data and triggers browser-based alerts.

#### 2. Accessible UI/UX (High Priority)
- **Requirement:** High-contrast colors, large touch targets, and responsive layout.
- **Localization:** UI is provided in **Swedish**.

#### 3. Symptom Logging (High Priority)
- **Requirement:** A simple form to log energy levels (1-5) and physical symptoms.
- **Persistence:** Logs are saved to the backend to show a basic history.

#### 4. Secure AI Health Chat (Medium Priority)
- **Requirement:** Chat interface for questions about vitamin Å or general health.
- **Security:** The backend handles the Gemini API key to prevent exposure.

---

## Functional Requirements (MVP)

| ID | Feature | Description |
|:---|:---|:---|
| **FR1** | **Global Data Access** | All data is stored in a shared/single session (Auth added in v2). |
| **FR2** | **Browser Notifications** | Request browser permission to send "Take your Vitamin Å" alerts. |
| **FR3** | **Responsive Design** | UI must work on Chrome/Safari (Mobile) and Desktop browsers. |
| **FR4** | **AI Proxy** | Backend forwards queries to Gemini to avoid client-side API calls. |

---

## Non-Functional Requirements

- **Privacy:** Data is stored on the server; a medical disclaimer must be visible.
- **Performance:** App must load in under 2 seconds on a standard 4G connection.
- **Security:** No API keys (Gemini) shall be stored in the frontend environment variables.
- **Accessibility:** Targeted WCAG 2.1 AA compliance (large text, high contrast).

---

## Future Enhancements (Post-MVP)
- [ ] **User Authentication:** JWT-based accounts to separate user data.
- [ ] **Family Portal:** Shared access for family members to monitor adherence.
- [ ] **PWA / Offline Mode:** Advanced Service Worker logic for logging without internet.
- [ ] **Email/SMS Alerts:** Fallback notifications if the browser is closed.

---

## Security & Disclaimer
- **Security:** Communication between React and FastAPI must use HTTPS.
- **Disclaimer:** Pill Pal is a support tool for health management and is not a substitute for professional medical diagnosis or treatment. All users are advised to consult a doctor.