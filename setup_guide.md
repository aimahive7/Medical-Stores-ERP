# Setup Guide: Shobha Medical Stores ERP

Follow these steps to get the full ERP system up and running on your local machine.

## 1. Database Setup (PostgreSQL)
1. Ensure PostgreSQL is installed and running.
2. Create a database named `shobha_medical`.
3. Run the schema script located at `database/schema.sql` to create all tables and types.
   ```bash
   psql -U postgres -d shobha_medical -f database/schema.sql
   ```

## 2. Backend API Setup
1. Navigate to the `backend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update the `.env` file with your database credentials.
4. Start the server (using nodemon for development):
   ```bash
   npm run dev
   ```
   *The API will be available at `http://localhost:5000`.*

## 3. Web Frontend Setup (Admin & Website)
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The web app will be available at `http://localhost:5173`. Dashboard is at `/admin`, Billing at `/billing`.*

## 4. Mobile App Setup (Flutter)
1. Ensure Flutter is installed and configured (`flutter doctor`).
2. Navigate to the `mobile` directory.
3. Fetch dependencies:
   ```bash
   flutter pub get
   ```
4. Run the app on a connected device or emulator:
   ```bash
   flutter run
   ```

## 5. Deployment Notes
- For production, build the frontend using `npm run build`.
- Use a process manager like PM2 for the Node.js backend.
- Ensure the `JWT_SECRET` in `.env` is updated to a strong, unique key.
