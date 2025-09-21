# How to Run the Contact Book Application

## Quick Start Instructions

### 1. Start the Backend Server
Open a terminal/command prompt and run:
```bash
cd backend
node server.js
```
You should see:
```
Server is running on http://localhost:5000
Press Ctrl+C to stop the server
Connected to SQLite database
Contacts table ready
```

### 2. Start the Frontend (in a new terminal)
Open another terminal/command prompt and run:
```bash
cd frontend
npm start
```
This will start the React app on http://localhost:3000

### 3. Use the Application
- Open your browser and go to http://localhost:3000
- You should see the Contact Book application
- Try adding a contact using the form
- The contact should appear in the list below

## Troubleshooting

### If you get "Failed to fetch contacts" error:
1. Make sure the backend server is running on port 5000
2. Check that you can access http://localhost:5000/health in your browser
3. Make sure both servers are running simultaneously

### If the frontend won't start:
1. Make sure you're in the frontend directory
2. Run `npm install` to install dependencies
3. Try `npm start` again

### If the backend won't start:
1. Make sure you're in the backend directory
2. Run `npm install` to install dependencies
3. Try `node server.js` again

## Alternative: Use the Batch Files
I've created batch files for easy startup:

**Windows:**
- Double-click `start-backend.bat` to start the backend
- Double-click `start-frontend.bat` to start the frontend

## Testing the API
You can test the backend API directly:

**Health Check:**
```bash
curl http://localhost:5000/health
```

**Get Contacts:**
```bash
curl http://localhost:5000/contacts
```

**Add a Contact:**
```bash
curl -X POST http://localhost:5000/contacts -H "Content-Type: application/json" -d "{\"name\":\"John Doe\",\"email\":\"john@example.com\",\"phone\":\"1234567890\"}"
```

## Features to Test
1. ✅ Add a new contact (name, email, phone)
2. ✅ View contacts in the list
3. ✅ Delete a contact (click the trash icon)
4. ✅ Input validation (try invalid email or phone)
5. ✅ Responsive design (resize browser window)
6. ✅ Pagination (add more than 10 contacts to see pagination)

The application is now ready to use!
