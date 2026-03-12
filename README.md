# MicoHood - Neighborhood Social Networking App

A comprehensive React Native mobile application for neighborhood communities, featuring social feeds, events management, marketplace, messaging, and admin tools.

## 🚀 Features

### User Features
- **Authentication & Onboarding** - Complete signup/login flow with KYC verification
- **Neighborhood Discovery** - Search and join local neighborhoods
- **Community Feeds** - Discussions, alerts, and announcements
- **Marketplace** - Buy/sell items within your neighborhood
- **Events Management** - Create and discover local events
- **Real-time Messaging** - Direct messaging between neighbors
- **Explore** - Browse local services and recommendations
- **Profile Management** - Customizable user profiles and settings
- **Notifications** - Stay updated with community activities

### Admin Features
- **Member Management** - View all members, assign moderators
- **Content Moderation** - Approve/reject pending posts
- **User Actions** - Mute, remove, or promote users

## 📱 Tech Stack

- **Framework:** React Native with Expo
- **Language:** TypeScript
- **Navigation:** Custom navigation system (OnboardingFlow.tsx)
- **UI:** Custom components with emoji icons
- **Styling:** StyleSheet with centralized theme

## 🏗️ Project Structure

```
MicoHoodApp/
├── src/
│   ├── screens/              # All screen components (48 screens)
│   │   ├── OnboardingFlow.tsx     # Main navigation controller
│   │   ├── Authentication/        # Login, Signup, Password screens
│   │   ├── KYC/                   # Verification screens
│   │   ├── Neighborhood/          # Community screens
│   │   ├── Messaging/             # Chat screens
│   │   ├── Admin/                 # Moderator tools
│   │   └── Settings/              # User settings
│   ├── constants/
│   │   └── theme.ts          # Colors and sizing constants
│   ├── components/           # Reusable components
│   └── assets/               # Images and icons
├── app/                      # Expo Router files
└── package.json
```

## 🎨 Design System

### Theme Constants
```typescript
COLORS: {
  primary: '#007AFF',
  secondary: '#5856D6',
  background: '#FFFFFF',
  text: '#000000',
  textSecondary: '#8E8E93',
  border: '#E5E5EA',
  gray: '#C7C7CC',
  lightGray: '#F2F2F7'
}

SIZES: {
  h1: 32, h2: 24, h3: 20,
  body: 16, small: 14,
  padding: 20, margin: 16, radius: 12
}
```

## 📦 Installation

```bash
# Clone repository
git clone https://github.com/Dollypee18/MicoHoodApp.git
cd MicoHoodApp

# Install dependencies
npm install

# Start development server
npx expo start
```

## 🧪 Testing the App

### Option 1: Expo Go (Quick Testing)
1. Install **Expo Go** app on your phone
2. Run `npx expo start`
3. Scan QR code with Expo Go

### Option 2: iOS Simulator / Android Emulator
```bash
# iOS (requires Mac)
npx expo start --ios

# Android
npx expo start --android
```

### Option 3: Build for Testing
```bash
# Install EAS CLI
npm install -g eas-cli

# Configure build
eas build:configure

# Create preview build
eas build --platform android --profile preview
```

## 🗺️ Navigation Flow

```
Splash → Onboarding → Signup/Login → KYC → Neighborhood Selection → Main App

Main App Sections:
├── Neighborhood (Home)
│   ├── About
│   ├── Discussions
│   ├── Alerts
│   └── Listings
├── Explore
├── Events
├── Messages
├── Notifications
└── Settings
    ├── Profile
    ├── Change Password
    └── Privacy
```

## 📄 All Screens (48 Total)

**Authentication (9)** • **KYC (6)** • **Neighborhood (11)** • **Content (4)** • **Messaging (2)** • **Explore/Events (2)** • **Admin (3)** • **Settings (4)** • **Errors (3)** • **Main (4)**

See [NAVIGATION_GUIDE.md](NAVIGATION_GUIDE.md) for detailed flow.

## 🎯 Current Status

✅ **Completed:**
- All 48 UI screens
- Complete navigation system
- Authentication & KYC flow
- Community features (discussions, alerts, listings)
- Messaging system
- Events management
- Admin panel
- Settings & profile management

🚧 **In Progress:**
- Backend API integration
- Real-time data synchronization
- Push notifications
- Image upload functionality

## 📚 Documentation

- **[Navigation Guide](NAVIGATION_GUIDE.md)** - Complete navigation flow
- **[Project Documentation](PROJECT_DOCUMENTATION.md)** - Technical details

## 🤝 Contributing

This is a private project. For collaboration inquiries, please contact the repository owner.

## 📝 License

Proprietary - All rights reserved

---

**Note:** This is a UI prototype. Backend integration is in development.
