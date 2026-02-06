# Daily Planner Agent - Component Explanation

This project is a web-based application that creates personalized daily schedules using AI technology. Below is a breakdown of each component:

## 1. Frontend Components

### index.html
- **Purpose**: Main HTML structure of the application
- **Features**:
  - Clean, responsive layout with gradient header
  - Input section for activities, start/end times, and preferences
  - Output section to display the generated schedule
  - Loading spinner and error handling elements
  - Action buttons for printing and saving the schedule

### styles.css
- **Purpose**: Styling and layout for the application
- **Features**:
  - Modern UI with gradient backgrounds and shadows
  - Responsive design for different screen sizes
  - Visual hierarchy with proper spacing and typography
  - Interactive elements with hover effects
  - Card-based layout for schedule items

### script.js
- **Purpose**: Client-side JavaScript functionality
- **Features**:
  - Form submission handling with validation
  - AJAX communication with the backend API
  - Dynamic schedule display generation
  - Loading state and error handling
  - Print and save functionality for schedules
  - Parsing of AI-generated schedule responses

## 2. Backend Components

### server.js
- **Purpose**: Node.js backend server that connects to the Gemini API
- **Features**:
  - Express.js server setup with CORS middleware
  - `/api/generate-schedule` endpoint for processing requests
  - Integration with Google's Gemini AI model
  - Prompt construction for AI schedule generation
  - Response parsing and formatting
  - Error handling and logging

### package.json
- **Purpose**: Project metadata and dependencies
- **Dependencies**:
  - `express`: Web framework for Node.js
  - `cors`: Cross-origin resource sharing middleware
  - `dotenv`: Environment variable management
  - `nodemon`: Development utility for auto-restarting server

## 3. Configuration Files

### .env
- **Purpose**: Environment variables storage
- **Variables**:
  - `GEMINI_API_KEY`: Google Gemini API key for authentication
  - `PORT`: Port number for the backend server (defaults to 3000)

### .env.example
- **Purpose**: Template for environment variable setup
- **Usage**: Provides guidance for developers to set up their own .env file

## 4. Architecture Overview

The application follows a client-server architecture:

1. **Client-Side** (Frontend):
   - Collects user input (activities, times, preferences)
   - Sends requests to the backend API
   - Displays the generated schedule
   - Provides UI for printing and saving

2. **Server-Side** (Backend):
   - Receives requests from the frontend
   - Constructs prompts for the Gemini AI
   - Communicates with the Gemini API
   - Parses and formats the AI response
   - Returns structured schedule data to the frontend

## 5. AI Integration

The application leverages Google's Gemini AI model (specifically gemini-2.5-flash) to:
- Understand user activities and preferences
- Generate optimized time allocations
- Create realistic and balanced daily schedules
- Format responses in a structured way for easy parsing

## 6. Key Features

- **AI-Powered Scheduling**: Uses advanced AI to create personalized schedules
- **Responsive Design**: Works well on different device sizes
- **Real-time Generation**: Quickly generates schedules based on user input
- **Export Options**: Allows users to print or save their schedules
- **Error Handling**: Robust error handling for network and API issues
- **Customizable Preferences**: Allows users to specify timing constraints