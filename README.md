# Coders Website

This repository contains a full-stack web application for a social platform called "Coders Website". The project is organized into three main folders:

- **AI_System/**: Contains AI-related services and scripts for embeddings and matching.
- **Coder_Website_Backend/**: Node.js/Express backend for API, authentication, database, and real-time socket communication.
- **Coder_Website_Frontend/**: React frontend for the user interface.

---

## Project Structure

```
AI_System/
  package.json
  test-embed.js
  test-gemini.js
  Services/
    Embeddings.js
    Matcher.js

Coder_Website_Backend/
  package.json
  public/
  src/
    app.js
    Constant.js
    index.js
    Cloudinary/
    Controller/
    db/
    Middleware/
    Model/
    Routes/
    Socket/
    Utils/
  uploads/

Coder_Website_Frontend/
  package.json
  public/
  src/
    App.jsx
    Components/
    Pages/
    store/
    ...
```

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Backend Setup
1. Navigate to the backend folder:
   ```sh
   cd Coder_Website_Backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Configure environment variables (e.g., MongoDB URI, Cloudinary keys).
4. Start the backend server:
   ```sh
   npm start
   ```

### Frontend Setup
1. Navigate to the frontend folder:
   ```sh
   cd Coder_Website_Frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the frontend development server:
   ```sh
   npm run dev
   ```

### AI System Setup (Optional)
1. Navigate to the AI system folder:
   ```sh
   cd AI_System
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Run test scripts as needed:
   ```sh
   node test-embed.js
   node test-gemini.js
   ```

---

## Features
- User authentication (sign up, login)
- Real-time chat and messaging
- Post creation and feed
- Discover and connect with other users
- AI-powered recommendations (via AI_System)
- Profile management

---

## Technologies Used
- **Frontend:** React, Tailwind CSS, Vite
- **Backend:** Node.js, Express, MongoDB, Socket.io
- **AI System:** Node.js, custom embedding/matching services

---

## Folder Details
- **AI_System/**: Handles AI/ML features like embeddings and user matching.
- **Coder_Website_Backend/**: REST API, authentication, database models, controllers, and real-time sockets.
- **Coder_Website_Frontend/**: React app, pages, components, and state management.

---

## License
This project is licensed under the MIT License.

---

## Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

---

## Contact
For questions or support, please contact the project maintainer.
