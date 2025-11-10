# Virtual Classroom

A web-based platform for real-time online learning with video, whiteboard, and chat.

## Features

- Combined login and signup page
- Live video conferencing (Jitsi)
- Collaborative whiteboard (Canvas + Socket.IO)
- Real-time chat (Firestore)
- Participation dashboard

## Setup

1. Clone the repo and install dependencies:

   bash
   npm install

2. Set up Firebase and replace config in `firebase.js`.

3. Start the app:

   bash
   npm start

## Project Structure

src/
├── components/
│ ├── AuthGateway.js
│ ├── Chat.js
│ ├── CollaborationRoom.js
│ ├── Dashboard.js
│ ├── Landing.js
│ ├── VideoRoom.js
│ └── Whiteboard.js
├── firebase.js
├── App.js
└── App.css
