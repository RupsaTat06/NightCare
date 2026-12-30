# 🌙 NightCare – After-Hours Healthcare & Essential Supply Availability Tracker

**Know what's available. Find care when it matters.**

NightCare is a community-powered healthcare availability platform designed to help people discover nearby pharmacies, clinics, and diagnostic laboratories, especially when access to essential healthcare services becomes difficult after regular hours.

It allows users to explore healthcare facilities, check reported medicine and service availability, view facility locations on an interactive map, and contribute updated availability information.

🔗 **Live Website:** (https://night-care.vercel.app)

---

## 📸 Website Preview

![NightCare Homepage](screenshots/nightcare-homepage.png)

---

## 📌 Problem Statement

Finding an open pharmacy, clinic, or diagnostic laboratory during late hours can be challenging. People may need to visit multiple locations just to discover whether a medicine is in stock or a particular healthcare service is available.

Information about local healthcare availability is often scattered, outdated, or difficult to access.

## 💡 Our Solution

NightCare provides a centralized platform where users can:

- Discover nearby pharmacies, clinics, and diagnostic laboratories.
- Search for healthcare facilities, medicines, and services.
- Check community-reported availability information.
- View facility locations on an interactive map.
- Detect their current location.
- Sign in and contribute availability updates.

The goal is to make essential healthcare information easier to discover and more accessible.

---

## ✨ Key Features

### 🏥 Healthcare Facility Discovery
- Explore pharmacies, clinics, and diagnostic laboratories.
- Browse facilities through category-based filters.
- View facility details, contact information, and location information.

### 🔎 Smart Search
- Search by facility name, category, area, or address.
- Search for medicine names and healthcare services.

### 💊 Availability Tracking
- Pharmacies: Report medicine availability as In Stock, Low Stock, Out of Stock, or Unknown.
- Clinics and diagnostic laboratories: Report services as Available, Limited, Unavailable, or Unknown.
- Display the latest submitted availability information.

### 📍 Interactive Map
- View facility markers using Leaflet and OpenStreetMap.
- Explore facility locations visually.
- Detect the user's current location through browser geolocation.

### 👥 Community Contributions
- User registration and login through Supabase Authentication.
- Authenticated users can submit availability updates.
- Updates are labelled as community-reported.
- Submission timestamps help users understand how recent an update is.

### 🔐 Database and Access Control
- Supabase PostgreSQL database.
- Row Level Security (RLS) policies.
- Restricted database permissions for public and authenticated users.
- Validation for submitted medicine and service names.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| CSS | Styling and interface |
| Supabase | Database and authentication |
| PostgreSQL | Data storage |
| Leaflet | Interactive maps |
| OpenStreetMap | Map data |
| Browser Geolocation API | Current location detection |
| Vercel | Website deployment |
| Git & GitHub | Version control |

---

## 🖥️ Application Screens and Workflow

1. **Home:** Introduction to NightCare and access to healthcare categories.
2. **Explore Services:** Browse pharmacies, clinics, and diagnostic laboratories.
3. **Availability Dashboard:** Search and filter healthcare facilities and view reported availability.
4. **Facility Details:** View information about a selected facility and its latest availability reports.
5. **Submit Availability Update:** Sign in and contribute medicine or service availability information.
6. **Interactive Map:** Explore facility markers and detect your current location.
7. **About:** Learn about the purpose and functionality of NightCare.

---

## 🚀 Getting Started

Follow these instructions to run NightCare locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/RupsaTat06/NightCare.git
```

### 2. Navigate to the Project Directory

```bash
cd NightCare
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_or_publishable_key
```

Replace the placeholders with your own Supabase project URL and public client key.

**Important:** Never expose your Supabase service-role key or commit your `.env` file to GitHub.

### 5. Configure Supabase

Create a Supabase project and configure the required database tables:

- `facilities`
- `facility_inventory`
- `facility_services`

Enable Row Level Security and configure the required access policies.

Configure Supabase Authentication and add your local and deployed application URLs to the authentication URL settings.

### 6. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

### 7. Create a Production Build

```bash
npm run build
```

---

## 🗄️ Database Structure

NightCare uses three primary PostgreSQL tables:

| Table | Description |
|---|---|
| `facilities` | Stores healthcare facility details, categories, addresses, and coordinates. |
| `facility_inventory` | Stores pharmacy medicine availability reports. |
| `facility_services` | Stores clinic and diagnostic laboratory service availability reports. |

Supabase Authentication manages user accounts, while Row Level Security controls access to database operations.

---

## 🔒 Reliability and Transparency

NightCare distinguishes between community-reported and owner-confirmed information.

Availability updates are not guaranteed to reflect real-time inventory or service conditions. Users should verify important information directly with the facility before travelling or making healthcare decisions.

The current prototype includes fictional demonstration facility records and illustrative coordinates. These should not be treated as verified real-world facility listings.

---

## 🔮 Future Enhancements

The following improvements are planned for future development:

- Mobile-responsive interface improvements.
- Facility opening-hours reporting.
- Distance-based sorting of nearby facilities.
- Improved verification workflows for facility owners.
- More comprehensive and verified healthcare facility coverage.
- Notifications when availability information changes.

---

## 🎯 Project Objective

NightCare aims to reduce the uncertainty involved in finding essential healthcare facilities and supplies, particularly during after-hours situations.

By combining location-based discovery, community contributions, and centralized availability information, the project seeks to make local healthcare information easier to access.

---

## 👩‍💻 Project Status

**Current Status:** Working prototype deployed on Vercel.

The application includes a React frontend, Supabase database integration, user authentication, community availability reporting, search and filtering, and interactive location mapping.

---

**NightCare – Because access to essential healthcare information should not depend on the time of day.** 🌙