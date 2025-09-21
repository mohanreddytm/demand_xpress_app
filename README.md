# Contact Book Web Application

A responsive web-based contact book application built with React frontend and Node.js/Express backend. Users can add, view, and delete contacts with real-time updates and pagination support.

## Features

- ✅ **Responsive Design**: Works seamlessly on both desktop and mobile devices
- ✅ **Contact Management**: Add, view, and delete contacts
- ✅ **Input Validation**: Email format validation and 10-digit phone number validation
- ✅ **Pagination**: Efficient contact fetching with pagination support
- ✅ **Real-time Updates**: Immediate UI updates when adding/deleting contacts
- ✅ **Error Handling**: Comprehensive error handling with user-friendly messages
- ✅ **Database Storage**: SQLite database for persistent contact storage

## Tech Stack

### Frontend
- **React** - UI framework
- **Axios** - HTTP client for API calls
- **CSS3** - Responsive styling with Flexbox and Grid

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database for contact storage
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## Project Structure

```
demand_xpress_assignment/
├── backend/
│   ├── index.js          # Express server and API routes
│   ├── db.js             # Database connection and setup
│   ├── package.json      # Backend dependencies
│   └── contacts.db       # SQLite database (created automatically)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ContactForm.js    # Contact input form
│   │   │   ├── ContactList.js    # Contact display list
│   │   │   └── Pagination.js     # Pagination controls
│   │   ├── App.js        # Main application component
│   │   ├── App.css       # Application styles
│   │   └── index.js      # React entry point
│   └── package.json      # Frontend dependencies
├── .gitignore           # Git ignore rules
└── README.md           # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd demand_xpress_assignment
```

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

## Running the Application

### Development Mode

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000`

3. **Access the Application**
   Open your browser and navigate to `http://localhost:3000`

### Production Mode

1. **Build the Frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Start the Backend**
   ```bash
   cd backend
   npm start
   ```

## API Endpoints

### Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/contacts` | Get all contacts with pagination | Query params: `page`, `limit` |
| POST | `/contacts` | Add a new contact | `{ "name": "string", "email": "string", "phone": "string" }` |
| DELETE | `/contacts/:id` | Delete a contact by ID | None |
| GET | `/health` | Health check endpoint | None |

### Example API Usage

**Add a Contact:**
```bash
curl -X POST http://localhost:5000/contacts \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "phone": "1234567890"}'
```

**Get Contacts (Paginated):**
```bash
curl "http://localhost:5000/contacts?page=1&limit=10"
```

**Delete a Contact:**
```bash
curl -X DELETE http://localhost:5000/contacts/1
```

## Database Schema

The SQLite database contains a single `contacts` table:

```sql
CREATE TABLE contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Validation Rules

### Frontend Validation
- **Name**: Required field
- **Email**: Must be a valid email format (regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`)
- **Phone**: Must be exactly 10 digits (regex: `/^\d{10}$/`)

### Backend Validation
- Server-side validation mirrors frontend validation
- Email uniqueness constraint in database
- Proper error messages for validation failures

## Responsive Design

The application is fully responsive with breakpoints at:
- **Desktop**: 769px and above
- **Tablet**: 481px - 768px
- **Mobile**: 480px and below

### Mobile Features
- Stacked form layout
- Touch-friendly buttons
- Optimized contact list display
- Responsive pagination controls

## Error Handling

- **Client-side**: Form validation with real-time feedback
- **Server-side**: Comprehensive error handling with appropriate HTTP status codes
- **User Experience**: Clear error messages and loading states

## Development Scripts

### Backend Scripts
```bash
npm start      # Start production server
npm run dev    # Start development server with nodemon
```

### Frontend Scripts
```bash
npm start      # Start development server
npm run build  # Build for production
npm test       # Run tests
```

## Deployment

### Backend Deployment
- Deploy to services like Heroku, Render, or Railway
- Set environment variables for production
- Ensure SQLite database persistence

### Frontend Deployment
- Deploy to services like Vercel, Netlify, or GitHub Pages
- Build the React app: `npm run build`
- Serve the `build` folder

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m "Add feature"`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Contact

For questions or support, please open an issue in the repository.
