// server.js - Backend implementation to connect to Gemini API
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000; // Changed to 3000 to match README

// Middleware
app.use(cors({
  origin: '*' // Allow all origins during development
}));
app.use(express.json());
app.use(express.static('.')); // Serve static files from the root directory

// Route to generate schedule using Gemini API
app.post('/api/generate-schedule', async (req, res) => {
  try {
    const { activities, startTime, endTime, preferences } = req.body;

    // Construct the prompt for Gemini
    let prompt = `Create a detailed daily schedule based on the following information:\n\n`;
    prompt += `Activities: ${activities}\n`;
    prompt += `Preferred start time: ${startTime}\n`;
    prompt += `Preferred end time: ${endTime}\n`;
    
    if (preferences) {
      prompt += `Additional preferences: ${preferences}\n`;
    }
    
    prompt += `\nPlease organize these activities into a logical daily schedule with appropriate time allocations. `;
    prompt += `Return the schedule in a structured format with time blocks and activities. `;
    prompt += `Each time block should have a start and end time, and a description of the activity. `;
    prompt += `Make sure the schedule is realistic and balanced.`;

    // Call the Gemini API
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API request failed with status ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      throw new Error('Invalid response format from Gemini API');
    }

    // Parse the generated text to extract the schedule
    const schedule = parseScheduleFromText(generatedText, startTime, endTime);

    res.json({ schedule });
  } catch (error) {
    console.error('Error generating schedule:', error);
    res.status(500).json({ error: error.message });
  }
});

// Function to parse the schedule from the text response
function parseScheduleFromText(text, startTime, endTime) {
  // Simple parsing logic to extract time and activity pairs
  const lines = text.split('\n');
  const schedule = [];

  // Regular expression to match time patterns like "9:00 AM - 10:00 AM" or "09:00-10:00"
  const timeRegex = /(\d{1,2}:\d{2}(?:\s?[AP]M)?)(?:\s*[-–]\s*)(\d{1,2}:\d{2}(?:\s?[AP]M)?)/gi;
  
  for (const line of lines) {
    const timeMatch = timeRegex.exec(line);
    if (timeMatch) {
      const timeRange = timeMatch[0];
      // Extract the activity description (everything after the time range)
      const activity = line.replace(timeMatch[0], '').trim().replace(/^[\-–:\s]+/, '');
      
      if (activity) {
        schedule.push({
          time: timeRange,
          activity: activity
        });
      }
      
      // Reset regex index for next iteration
      timeRegex.lastIndex = 0;
    }
  }
  
  // If parsing didn't work well, return an empty array
  if (schedule.length === 0) {
    // Fallback: return a simple message
    return [{
      time: "Error",
      activity: "Could not parse schedule from AI response"
    }];
  }
  
  return schedule;
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});