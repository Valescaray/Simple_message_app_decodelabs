# Simple Message App

A full-stack messaging application built with a React frontend, a Node.js/Express backend, and a PostgreSQL database. The application allows users to register with an email and username, send messages, and retrieve all messages associated with a specific username.

---

## Architecture Overview

- **Frontend**: React application (located in `client/client`)
- **Backend**: Node.js & Express server (located in `server`)
- **Database**: PostgreSQL (configured via remote server or environment variables)

---

## Installation

Follow these step-by-step commands to get the application set up locally:

### 1. Prerequisites
Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16.x or higher recommended)
- [npm](https://www.npmjs.com/) (installed automatically with Node.js)
- A PostgreSQL database (or access to a remote database)

### 2. Backend Setup
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install the server dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory (if not already present) and populate it with your PostgreSQL database credentials:
   ```env
   DB_HOST=your-database-host
   DB_USER=your-database-user
   DB_PASSWORD=your-database-password
   DB_NAME=your-database-name
   DB_PORT=5432
   PORT=8080
   ```

### 3. Frontend Setup
1. Navigate to the frontend React application directory:
   ```bash
   cd ../client/client
   ```
2. Install the client dependencies:
   ```bash
   npm install
   ```
3. Configure the backend API URL in the `client/client/.env` file:
   ```env
   REACT_APP_API_URL=http://localhost:8080
   ```

---

## Usage

### Running Locally

To run the application locally, you will need to start both the server and client applications.

#### 1. Start the Express Server
From the `server` directory, run:
```bash
npm start
```
The server will start running at [http://localhost:8080](http://localhost:8080).

#### 2. Start the React Client
From the `client/client` directory, run:
```bash
npm start
```
The client will start running in your browser at [http://localhost:3000](http://localhost:3000).

---

## License

This project is licensed under the [MIT License](LICENSE).
