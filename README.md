# Lawgic - Find the Right Lawyer Based on Real Case Experience

Lawgic is a full-stack Web Application that connects users with lawyers based on matching legal problems to lawyers' past case experience and specializations.

---

## 🏗️ Complete Tech Stack Overview

### Frontend (Client-Side)
- **React.js (v18)**: The core JavaScript library used for building a modular, component-driven user interface.
- **Vite**: The build tool and development server, chosen for its extremely fast Hot Module Replacement (HMR) and optimized build times compared to standard Create React App.
- **Tailwind CSS**: A utility-first CSS framework used for all the styling, layout, and responsive design, ensuring a modern UI without writing custom CSS files.
- **React Router DOM**: Used for seamless Single Page Application (SPA) routing, allowing users to navigate between pages (e.g., Home, Login, Dashboard) without reloading the browser.
- **Redux Toolkit & React-Redux**: Used for global state management regarding the user's Authentication status (`authSlice`). It securely holds the logged-in user's data and JWT token across the entire application.
- **Axios**: A promise-based HTTP client used to make all API requests to the backend server.
- **Lucide React**: An open-source icon library used for crisp, scalable SVG icons throughout the interface.

### Backend (Server-Side)
- **Node.js**: The Javascript runtime executing the server-side code.
- **Express.js**: A minimal and flexible Node.js web application framework providing a robust set of features for web APIs, used to build all the RESTful routes.
- **MongoDB**: A NoSQL database used for its flexibility in storing JSON-like documents.
- **Mongoose**: An Object Data Modeling (ODM) library for MongoDB and Node.js. It manages relationships between data, provides schema validation, and translates between objects in code and the representation of those objects in MongoDB.
- **JSON Web Tokens (JWT)**: Used for stateless, secure user authentication. When a user logs in, the server generates a token that the React frontend stores and sends back with subsequent requests to access protected routes.
- **Bcrypt.js**: A password-hashing function used to encrypt user passwords before storing them in the MongoDB database, securing them against breaches.
- **Cors**: Express middleware used to enable Cross-Origin Resource Sharing, allowing our React frontend running on port 5173 to communicate with our Node backend running on port 5000.
- **Dotenv**: Loads environment variables from a `.env` file into `process.env`, keeping secrets like the MongoDB connection string and JWT Secret safe.

---

## 🧩 Detailed Feature Breakdown & How They Were Built

### 1. Authentication System (Registration & Login)
- **How it works**: Users can register as either a "Client/User" or a "Lawyer".
- **Backend Implementation**: 
  - `User.js` Mongoose model stores the email, hashed password, and role.
  - `authController.js` handles checking if an email exists, hashing passwords via `bcrypt`, and generating a token via `jsonwebtoken` upon successful creation or password match.
- **Frontend Implementation**:
  - `Login.jsx` & `Register.jsx` pages capture the user input.
  - Redux (`authSlice.js`) dispatches the payload and stores the resulting JWT token in the browser's `localStorage` to persist sessions seamlessly.

### 2. User Dashboard (Client Portal)
- **How it works**: A private portal where users can report their legal issues securely.
- **Backend Implementation**:
  - `Problem.js` Mongoose model saves the title, description, category, and location, bound precisely to the `userId` of the logged-in client.
  - `problemController.js` validates that only users with the `role === 'user'` can hit this endpoint via the `protect` middleware.
- **Frontend Implementation**:
  - `UserDashboard.jsx` fetches only problems associated with the current user using an Axios GET request mapped to `/api/problems/my`.

### 3. Lawyer Dashboard (Professional Portal)
- **How it works**: Lawyers can log in to build out their portfolio and seamlessly browse the feed of unresolved legal issues posted by clients.
- **Backend Implementation**:
  - `LawyerProfile.js` Model stores arrays of specializations and years of experience bound to the Lawyer's `User` ID.
  - `lawyerController.js` manages creating or editing these statistics.
- **Frontend Implementation**:
  - `LawyerDashboard.jsx` utilizes conditional rendering to show an edit form if a profile doesn't exist, or profile stats if it does. It simultaneously fetches open problems queried from the backend `/api/problems` endpoint so the lawyer can review cases immediately.

### 4. Search & Match Engine
- **How it works**: Enables clients to find specialized lawyers based on problem category and location.
- **Backend Implementation**:
  - The `GET /api/lawyers` route dynamically constructs a MongoDB query. If a user passes a category or location query parameter, Mongoose uses `$in` and regex `$regex` operators to fetch only matching `LawyerProfile` documents.
- **Frontend Implementation**:
  - `SearchLawyers.jsx` page appends the input states to the URL query string via Axios, retrieving the specific filtered array of lawyers and mapping them neatly into UI cards.

### 5. Messaging & Communication
- **How it works**: Allows direct, secure text communication between a User and a matched Lawyer.
- **Backend Implementation**:
  - `Message.js` Mongoose model links a `senderId` and a `receiverId`.
  - `messageController.js` handles pulling a thread of messages where the current user is either the sender or receiver using the MongoDB `$or` operator.
  - The `/api/messages/conversations/list` route algorithmically extracts unique users from raw messages to construct a generic "Contacts list" sidebar.
- **Frontend Implementation**:
  - `Messages.jsx` acts as a complex interface with a Sidebar for contacts and a Main Chat window. It leverages React `useRef` to auto-scroll to the newest message, providing a modern chat experience.

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally on standard port (27017)

### 1. Setup the Backend
Open a terminal and run the following commands:
```bash
cd server
npm i
npm run dev
```
The backend will run on `http://localhost:5000`.

### 2. Setup the Frontend
Open a new terminal and run:
```bash
cd client
npm i
npm run dev
```
The frontend will run on `http://localhost:5173`. (Vite proxies `/api` calls to port 5000).
