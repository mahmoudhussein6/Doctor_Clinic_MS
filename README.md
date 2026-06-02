# Doctor Clinic Management System

A comprehensive clinic management system built with React, Firebase, and Vite. This system provides appointment booking, patient management, and medical history tracking for an ophthalmology clinic.

## Features

### For Patients (Regular Users)
- **Appointment Booking**: Book appointments with date and time selection
- **Time Slot Management**: Automatically disables already booked time slots
- **View Appointments**: View upcoming and past appointments
- **Medical History**: Access personal medical records and prescriptions
- **Download Prescriptions**: Download prescriptions as text files
- **Profile Management**: Edit personal information (name, phone)

### For Administrators
- **Dashboard Overview**: View statistics (total patients, users, appointments)
- **Patient Management**: Add, search, and manage patient records
- **Appointment Management**: Book, approve, reject, cancel, and edit appointments
- **Medical History**: Add and view patient medical records
- **User Management**: View all registered users and their appointment counts
- **Real-time Updates**: All data updates in real-time using Firebase Firestore

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Backend**: Firebase (Firestore, Authentication)
- **Routing**: React Router v6
- **Internationalization**: Custom i18n implementation (Arabic & English)
- **Icons**: Custom SVG icons

## Project Structure

```
src/
├── components/
│   ├── admin/           # Admin dashboard components
│   │   ├── OverviewSection.jsx
│   │   ├── AddPatientSection.jsx
│   │   ├── BookAppointmentSection.jsx
│   │   ├── ManageBookingsSection.jsx
│   │   ├── SearchPatientSection.jsx
│   │   ├── MedicalHistorySection.jsx
│   │   ├── UsersSection.jsx
│   │   └── ... (shared components)
│   ├── auth/            # Authentication components
│   │   ├── ProtectedRoute.jsx
│   │   └── AdminRoute.jsx
│   └── LandingPageView.jsx
├── context/
│   └── AuthContext.jsx  # Authentication context
├── pages/
│   ├── HomePage.jsx     # Patient dashboard
│   ├── AdminDashboard.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   └── NotFound.jsx
├── services/
│   ├── authService.js   # Firebase authentication
│   ├── adminService.js  # Admin operations
│   └── appointmentService.js  # Appointment operations
├── firebase/
│   └── config.js        # Firebase configuration
├── App.jsx              # Main app component with routing
├── translations.js      # Arabic & English translations
└── App.css
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Doctor_Clinic_Management_System
```

2. Install dependencies:
```bash
npm install
```

3. Set up Firebase:
   - Create a new project in Firebase Console
   - Enable Authentication (Email/Password and Google)
   - Create a Firestore database
   - Copy your Firebase config and update `src/firebase/config.js`

4. Start the development server:
```bash
npm run dev
```

5. Build for production:
```bash
npm run build
```

## Firebase Collections

The app uses the following Firestore collections:

- **users**: User profile information
- **patients**: Patient records (for admin-created patients)
- **appointments**: Appointment bookings
- **medicalHistory**: Medical records and prescriptions

## Authentication

The app supports:
- Email/Password registration and login
- Google Sign-In
- Role-based routing (Admin vs Regular User)

## Internationalization

The app supports two languages:
- Arabic (ar) - Default
- English (en)

Language can be toggled from the landing page or any authenticated page.

## Admin Email

Set your admin email in `src/components/auth/AdminRoute.jsx` to control who can access the admin dashboard.

## License

This project is proprietary software for Dr. Amira Hamdy Sayed Ophthalmology Clinic.
