---
description: How to run the Angular frontend for PresentOn
---

To start the Angular development server:

1. Ensure the FastAPI backend is running on `http://localhost:8000`.
2. Navigate to the angular directory:
   ```bash
   cd servers/angular
   ```
3. Install dependencies (if not already done):
   ```bash
   npm install
   ```
4. Start the development server:
// turbo
   ```bash
   npm start
   ```
The application will be available at `http://localhost:4200`.
API calls will be proxied to the FastAPI backend as configured in `proxy.conf.json`.
