SkillSwap
SkillSwap is a responsive peer-to-peer skill exchange platform built with React. It helps users discover people who can teach skills they want to learn and connect with people interested in the skills they can offer.
Problem Statement
Learning a new skill can be expensive, and finding a suitable learning partner can be difficult. SkillSwap provides a platform for discovering mutually beneficial learning opportunities through skill-based recommendations and direct messaging.
Features
- User authentication: Registration, login, logout, form validation and protected routes.
- Personalized dashboard: Recommended learning partners and profile completion tracking.
- Skill management: Add, edit and delete offered and desired skills with categories, experience levels and descriptions.
- Smart matching: Rank potential partners using a weighted skill compatibility score from 0 to 100.
- Search and filters: Discover users by name, skill, location, category, experience level and mutual compatibility.
- Profile management: Update personal details, biography, headline and avatar.
- Messaging: Start conversations, send messages and track unread message counts.
- Local persistence: Preserve user profiles, sessions, skills and conversations using browser localStorage.
- Responsive design: Mobile-friendly interface built with Bootstrap and custom CSS.
Tech Stack
Technology	Purpose
React 18	Component-based user interface
JavaScript (ES6+)	Application logic
React Router DOM 6	Navigation and protected routes
React Context API & Hooks	Shared state management
Bootstrap 5 & CSS	Responsive layout and styling
Lucide React	Icons
JSON & localStorage	Seed data and browser-side persistence
Vite 6	Development server and build tooling
How the Matching Algorithm Works
The matching algorithm compares the skills a user offers with the skills another user wants to learn, and vice versa. Skill names are normalized and compared using exact or substring matching.
Matching criterion	Points
Partner offers a skill you want	+35 per matching offered skill
You offer a skill the partner wants	+30 per matching offered skill
Both users can teach each other	+25
Shared desired/offered skill categories	+8 per overlap, capped at 16
The final score is capped at 100. Higher-scoring partners appear first in the recommendations. The algorithm is rule-based, not machine learning.
Getting Started
Prerequisites
- Node.js (22 LTS or another version compatible with Vite 6)
- npm
Installation
Download or extract the project and open a terminal in the SkillSwap directory.
npm install
npm run dev
Open the local URL displayed in the terminal (typically http://localhost:5173).
Demo Account
Use the preloaded demo account or register a new account.
Field	Value
Email	aarav@skillswap.demo
Password	password123
Production Build
npm run build
npm run preview
The production build is generated in the dist/ directory.
Project Structure
SkillSwap/
├── src/
│   ├── components/       # Reusable UI components and route guards
│   ├── context/          # Authentication, skill and chat providers
│   ├── data/             # Demo users, categories and conversations
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # Application pages
│   ├── styles/           # Custom CSS
│   ├── utils/            # Matching, storage and formatting utilities
│   ├── App.jsx           # Routes and application layout
│   └── main.jsx          # Application entry point
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
Application Workflow
1. Register or log in using a demo account.
2. Complete your profile and add skills you can offer and want to learn.
3. View personalized recommendations on the dashboard.
4. Explore the community using search and filters.
5. Open a partner's profile and start a conversation.
Current Limitations
SkillSwap is a frontend prototype. It does not use a backend server or external database. Authentication is simulated in the browser, and passwords are stored as plain text in localStorage. Messaging is local to the browser and does not support real-time communication between devices. Use demo credentials only; do not enter sensitive information.
Future Enhancements
- Backend REST API and database integration.
- Secure authentication with password hashing and server-side authorization.
- Real-time messaging using WebSockets.
- Skill exchange requests, session scheduling and notifications.
- User ratings and feedback.
Author
Reddyvari Vignesh Reddy
- GitHub: VigneshReddy-25
- LinkedIn: Vignesh Reddy
