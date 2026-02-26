# TrackSphere - Incident Reporting & Tracking System

TrackSphere is a full-stack web application for reporting, tracking, and managing incidents within an organization. It provides a streamlined interface for users to report issues and for administrators to manage and resolve them.

## Features

### For Regular Users
- **Create Incidents** - Report problems/issues with a title and description
- **View Personal Incidents** - See all incidents you've submitted
- **Filter by Status** - View incidents by their current status (Open, In Progress, Closed)
- **Track Progress** - Monitor the resolution status of reported issues

### For Administrators
- **View All Incidents** - See complete list of incidents from all users
- **Statistics Dashboard** - View counts of open, in-progress, and closed incidents
- **Update Status** - Change incident status from Open → In Progress → Closed
- **Assign Incidents** - Assign incidents to specific team members for resolution
- **Delete Incidents** - Remove outdated or irrelevant incidents

## Tech Stack

### Frontend
- React 18+ with TypeScript
- Tailwind CSS for styling
- React Router for navigation
- Vite as build tool

### Backend
- Node.js with Express
- TypeScript
- MySQL Database
- JWT Authentication
- RESTful API

## Real-World Applications

TrackSphere can be used for various incident management scenarios:

1. **IT Help Desk** - Employees report technical issues (printer problems, software bugs, network issues)
2. **Facilities Management** - Staff report facility issues (broken lights, plumbing, HVAC problems)
3. **Customer Support** - Support teams manage customer complaints through to resolution
4. **Project Issue Tracking** - Development teams track bugs, blockers, and project problems
5. **Incident Response** - Security/operations teams track and resolve incidents

## Getting Started

### Prerequisites
- Node.js 18+
- MySQL 8.0+
- Docker (optional)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Arya101005/TrackSphere.git
cd TrackSphere
```

2. Install dependencies:
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. Configure environment variables:
```bash
# Backend .env file
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=tracksphere
JWT_SECRET=your_secret_key
PORT=5000
```

4. Start the application:

Using Docker:
```bash
docker-compose up --build
```

Or manually:
```bash
# Start backend (from backend directory)
npm run dev

# Start frontend (from frontend directory)
npm run dev
```

5. Access the application:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Project Structure

```
TrackSphere/
├── backend/
│   ├── src/
│   │   ├── config/       # Database configuration
│   │   ├── controllers/  # Route controllers
│   │   ├── middleware/  # Auth middleware
│   │   ├── routes/      # API routes
│   │   ├── types/       # TypeScript types
│   │   └── server.ts    # Main server file
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/       # React page components
│   │   ├── services/    # API services
│   │   ├── types/       # TypeScript types
│   │   ├── App.tsx      # Main app component
│   │   └── main.tsx     # Entry point
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/me` - Get current user

### Incidents
- `GET /api/incidents` - Get all incidents (admin)
- `GET /api/incidents/my` - Get user's incidents
- `POST /api/incidents` - Create new incident
- `PUT /api/incidents/:id` - Update incident (status/assignment)
- `DELETE /api/incidents/:id` - Delete incident (admin)
- `GET /api/incidents/stats` - Get incident statistics (admin)
- `GET /api/users` - Get all users (admin)

## License

MIT License
