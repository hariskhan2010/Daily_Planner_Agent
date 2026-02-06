# Daily Planner Agent

A web-based application that creates a personalized daily schedule from user input using AI technology.

## Features

- Input your daily activities and preferences
- Generate an optimized daily schedule using AI
- Customizable start and end times
- Print or save your generated schedule
- Frontend implementation ready for backend API integration

## Setup Instructions

1. Open the `index.html` file in a web browser
2. Input your daily activities (comma-separated)
3. Set your preferred start and end times
4. Add any additional preferences (optional)
5. Click "Generate Schedule" to create your personalized daily plan

## Backend Integration

This frontend application is designed to work with a backend service that handles the AI processing. The current implementation includes a mock function that simulates the backend response. To connect to a real backend:

### Setting up the Backend Server

1. Install Node.js dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the project root with your Gemini API key:
   ```
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   PORT=3000
   ```

3. Start the backend server:
   ```bash
   npm start
   ```

4. The backend will use the gemini-2.5-flash model for efficient and fast processing

5. The frontend will automatically connect to the backend server to generate schedules

## Files Included

- `index.html` - Main application interface
- `styles.css` - Styling for the application
- `script.js` - JavaScript functionality with backend-ready API integration
- `.env.example` - Template for backend environment configuration

## Usage Tips

- Be specific with your activities for better scheduling
- Include time estimates for activities when possible
- Use the preferences field to specify timing constraints
- Generated schedules are optimized for productivity and balance