# MediCare (`medico`) — Technical Architecture

## Single-File SPA Architecture

`index.html` implements a self-contained single-page application using Tailwind CSS (CDN) and modular vanilla JavaScript functions without an external bundler or backend server.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant DOM as Role Views & Modals (index.html)
    participant Store as Browser localStorage

    User->>DOM: Sign up / Log in with role (Patient, Doctor, Pharmacy)
    DOM->>Store: Persist user session & role data
    DOM-->>User: Reveal role-specific dashboard & default tab
    User->>DOM: Perform action (Add reminder / Book appointment / Place order / Verify Rx)
    DOM->>Store: Update client-side state
    DOM-->>User: Re-render stats, tab lists, and slide-in notification toast
```

## Screen & Modal Inventory

| Component | Element ID | Purpose |
|---|---|---|
| Welcome Screen | `welcomeScreen` | Entry landing view with Login and Signup triggers |
| Login Screen | `loginScreen` | Email + Username local sign-in form |
| Signup Screen | `signupScreen` | Account creation with role selector (`patient`, `doctor`, `pharmacy`) |
| Patient Dashboard | `patientDashboard` | 5-tab workspace: `medicines`, `search`, `appointments`, `records`, `pharmacy` |
| Doctor Dashboard | `doctorDashboard` | 4-tab workspace: `appointments`, `patients`, `prescriptions`, `schedule` |
| Pharmacy Dashboard | `pharmacyDashboard` | 4-tab workspace: `orders`, `inventory`, `prescriptions`, `delivery` |
| Add Medicine Modal | `addMedicineModal` | Schedule dosage & custom reminder times |
| Add Record Modal | `addRecordModal` | Log personal medical records |
| Medicine Info Modal | `medicineModal` | Display detailed drug information & interaction warnings |

## Automated Quality Gate

`scripts/validate-html.mjs` runs in GitHub Actions (`.github/workflows/ci.yml`) on every commit to ensure:
1. Valid HTML5 boilerplate (`<!DOCTYPE html>`, `<html lang="en">`, `<meta charset>`, viewport tag).
2. Presence of all core authentication screens, role dashboards, and modals.
3. Zero syntax errors across all embedded `<script>` blocks (parsed via Node.js `vm.Script`).
