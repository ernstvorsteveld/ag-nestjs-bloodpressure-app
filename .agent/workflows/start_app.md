---
description: Start the Blood Pressure Tracker application (Backend & Frontend)
---

1. Start the Database (Docker)
   Ensure Docker is running, then run:
   ```bash
   docker-compose up -d
   ```

2. Start the NestJS Backend
   Open a terminal and run:
   ```bash
   npm run start:dev
   ```
   The backend will start on `http://localhost:3000`.

3. Start the Angular Frontend
   Open a **new** terminal window/tab, navigate to the `frontend` directory, and run:
   ```bash
   cd frontend
   npm start
   ```
   The frontend will start on `http://localhost:4200`.

3. Access the Application
   Open your browser and navigate to:
   [http://localhost:4200](http://localhost:4200)
