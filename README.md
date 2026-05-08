# SocialImpact Hub
### Connecting Volunteers, NGOs, and Measurable Impact

<p align="left">
  <b>SocialImpact Hub</b> is a collaborative platform where NGOs discover skilled volunteers, volunteers find meaningful opportunities, and every contribution can be tracked as real-world impact.
</p>

<p align="left">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white">
  <img alt="Firebase Ready" src="https://img.shields.io/badge/Firebase-Ready-FFCA28?logo=firebase&logoColor=black">
  <img alt="Demo Mode" src="https://img.shields.io/badge/Offline-Demo%20Mode-7C3AED">
</p>

---

## Why this project?

Most platforms focus on only one side of social good:
- volunteer discovery
- or fundraising workflows

**SocialImpact Hub combines both journeys** into a continuous impact loop:

`Opportunity posted -> Volunteer applies -> Contribution recorded -> Impact surfaced`

This helps NGOs not just recruit help, but also build stronger impact narratives.

---

## Core Features

### For Volunteers
- Browse and filter verified opportunities by cause area
- View AI-assisted opportunity match scores
- Apply quickly and track application status
- Maintain a visible portfolio of contributions and certificates

### For NGOs
- Post new opportunities with skills, duration, and deadlines
- Review applicants and approve/reject in one place
- Track organization-level metrics in a dashboard
- Manage profile, verification status, and opportunity pipeline

### Platform Experience
- Firebase auth/data integration (when configured)
- Automatic fallback to local persistent demo mode
- Responsive, modern UI with clear role-based navigation

---

## Product Flow

1. NGO creates an opportunity  
2. Volunteers discover + apply  
3. NGO reviews and selects applicants  
4. Work gets delivered and tracked  
5. Impact is visible through dashboard + profile artifacts

---

## Tech Stack

- **Frontend:** React + TypeScript + Vite
- **State Management:** React Context API
- **Data/Auth:** Firebase (optional), Local Storage fallback
- **Styling:** Utility-first CSS classes
- **AI Utility:** Opportunity fit scoring service

---

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run locally

```bash
npm run dev
```

### 3) Build for production

```bash
npm run build
```

### 4) Preview production build

```bash
npm run preview
```

---

## Environment Setup (Optional Firebase)

Create a `.env` file in the root and add:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_DATABASE_URL=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

If Firebase config is missing or unavailable, the app safely runs in **Demo Mode** with local persistence.

---

## Screenshots

<img width="1912" height="911" alt="SocialImpact Hub Screen 1" src="https://github.com/user-attachments/assets/9aa7e4f3-405c-4def-ba20-fbfb9c9f5455" />
<img width="1885" height="914" alt="SocialImpact Hub Screen 2" src="https://github.com/user-attachments/assets/89291200-85a0-4615-8cf0-7e94ad37d10b" />
<img width="1903" height="913" alt="SocialImpact Hub Screen 3" src="https://github.com/user-attachments/assets/1ce8d0aa-1659-40d2-bce6-708a54adb2fd" />
<img width="1887" height="914" alt="SocialImpact Hub Screen 4" src="https://github.com/user-attachments/assets/ded2d012-a3a0-4a1f-9fb4-9f697edd1daa" />

---

## Roadmap

- Smarter AI matching based on volunteer history + project outcomes
- Campaign narrative generation from completed contributions
- Donor/CSR partner integrations
- Multi-language impact storytelling

---

## Contributors

- Manavi Khanna
- Sanchi Verma
- Sidh Kataria
- Tushar Pawar

---

## Vision

Build a unified ecosystem where **people, purpose, and measurable outcomes** come together to help NGOs scale their social impact with confidence.
