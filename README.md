# 🏥 MediCare (`medico`) — Digital Healthcare & Community Pharmacy Portal

[![MediCare HTML & JS Validation CI](https://github.com/achotanibhavikoffice-ui/medico/actions/workflows/ci.yml/badge.svg)](https://github.com/achotanibhavikoffice-ui/medico/actions/workflows/ci.yml)
![HTML5](https://img.shields.io/badge/HTML5-Single--Page_App-E34F26?logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/Logic-Vanilla_JS-F7DF1E?logo=javascript&logoColor=black)

A multi-role, browser-based healthcare and community pharmacy web portal built with **HTML5**, **Tailwind CSS**, and **Vanilla JavaScript** with client-side `localStorage` persistence. MediCare brings **Patients**, **Doctors**, and **Pharmacies** into unified role-specific dashboards with zero backend setup required.

---

## ✨ Key Features by Role

### 🧑‍⚕️ Patient Portal (5 Modules)
- **Medicine Reminders:** Schedule medications with custom dosage times (`Add Medicine` modal), track adherence, and manage daily reminders.
- **Medicine Search & Drug Interaction Checker:** Search the built-in medicine catalog, view usage/dosage details, and run drug interaction checks (`checkInteractions`).
- **Doctor Discovery & Appointments:** Search specialists, book in-clinic appointments, or initiate video consultation sessions.
- **Personal Health Records & Prescriptions:** Add personal medical records (`Add Health Record` modal) and upload/manage prescriptions.
- **Online Pharmacy & Cart:** Browse available medicines, adjust cart quantities, and submit orders directly to the pharmacy workflow.

### 👨‍⚕️ Doctor Portal (4 Modules)
- **Appointments Queue:** Review and manage upcoming patient bookings.
- **Patients Directory:** Track registered patient profiles and visit summaries.
- **Digital Prescriptions:** Generate, view, and manage digital prescriptions for patients.
- **Consultation Schedule:** View and coordinate daily consultation availability.

### 💊 Pharmacy Portal (4 Modules)
- **Order Fulfillment:** Process incoming patient medicine orders and dispatch completed orders.
- **Inventory Management:** Add new medicines and restock low-inventory catalog items.
- **Prescription Verification:** Verify or reject uploaded patient prescriptions before dispensing.
- **Delivery Dispatch:** Assign delivery drivers to outgoing pharmacy orders.

---

## 🏗️ Role Navigation & Application Architecture

*(See [ARCHITECTURE.md](ARCHITECTURE.md) for the complete screen, modal, and state-flow breakdown.)*

```mermaid
flowchart TB
    START[Welcome Screen<br/>Login / Create Account] --> AUTH{Selected Role<br/>stored in localStorage}

    AUTH -->|Patient| P[Patient Dashboard]
    AUTH -->|Doctor| D[Doctor Dashboard]
    AUTH -->|Pharmacy| PH[Pharmacy Dashboard]

    P --> P1[Medicines & Reminders]
    P --> P2[Search & Interaction Checker]
    P --> P3[Doctor Search & Appointments]
    P --> P4[Health Records & Uploads]
    P --> P5[Online Pharmacy & Cart]

    D --> D1[Appointments]
    D --> D2[Patients]
    D --> D3[Digital Prescriptions]
    D --> D4[Schedule]

    PH --> PH1[Orders Processing]
    PH --> PH2[Inventory & Restock]
    PH --> PH3[Prescription Verification]
    PH --> PH4[Delivery Assignment]
```

---

## 📁 Repository Structure

```text
medico/
├── index.html                 # Complete MediCare multi-role SPA (HTML5 + Tailwind CDN + Vanilla JS)
├── scripts/
│   └── validate-html.mjs      # Automated HTML structure, screen/modal ID & inline JS syntax validator
├── .github/workflows/ci.yml   # GitHub Actions CI running HTML/JS validation on every push
├── ARCHITECTURE.md            # Detailed screen map, modals, and client-side state model
├── .gitignore                 # Ignore rules for local tooling and OS files
└── README.md                  # Project documentation
```

---

## 🚀 Getting Started

Because MediCare is a zero-build static web application, you can run it immediately in any modern browser:

### Option 1: Open directly
Clone the repository and open `index.html` in Chrome, Edge, Firefox, or Safari:
```bash
git clone https://github.com/achotanibhavikoffice-ui/medico.git
cd medico
```

### Option 2: Serve with a local HTTP server
```bash
# Using Python
python -m http.server 8080

# Or using Node.js
npx serve .
```
Then visit `http://localhost:8080`.

### Run Automated Validation Checks
```bash
node scripts/validate-html.mjs
```

---

## ⚠️ Demo & Privacy Notice

MediCare runs as a **client-side demo application** storing accounts, reminders, cart items, prescriptions, and records locally in the browser's `localStorage`. It is intended for educational, UI prototyping, and portfolio demonstration purposes and is not intended for storing real Protected Health Information (PHI) or providing medical advice.
