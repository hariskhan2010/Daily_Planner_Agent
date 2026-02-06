// Daily Planner Agent - JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    const plannerForm = document.getElementById('planner-form');
    const activitiesInput = document.getElementById('activities');
    const startTimeInput = document.getElementById('start-time');
    const endTimeInput = document.getElementById('end-time');
    const preferencesInput = document.getElementById('preferences');
    const generateBtn = document.getElementById('generate-btn');
    const scheduleDisplay = document.getElementById('schedule-display');
    const placeholderText = document.getElementById('placeholder-text');
    const printBtn = document.getElementById('print-btn');
    const saveBtn = document.getElementById('save-btn');
    const loadingDiv = document.getElementById('loading');
    const errorMessage = document.getElementById('error-message');

    plannerForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const activities = activitiesInput.value.trim();
        const startTime = startTimeInput.value || '08:00';
        const endTime = endTimeInput.value || '20:00';
        const preferences = preferencesInput.value.trim();

        if (!activities) {
            showError('Please enter at least one activity');
            return;
        }

        // Show loading indicator
        showLoading();

        try {
            // Send request to backend to generate the schedule
            const schedule = await generateScheduleWithBackend(activities, startTime, endTime, preferences);

            // Display the generated schedule
            displaySchedule(schedule);

            // Enable action buttons
            printBtn.disabled = false;
            saveBtn.disabled = false;
        } catch (error) {
            console.error('Error generating schedule:', error);
            showError(`Error generating schedule: ${error.message}`);
        } finally {
            hideLoading();
        }
    });

    // Print button functionality
    printBtn.addEventListener('click', function() {
        window.print();
    });

    // Save button functionality
    saveBtn.addEventListener('click', function() {
        const scheduleContent = scheduleDisplay.innerHTML;
        const blob = new Blob([`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Daily Schedule</title>
                <style>
                    body { font-family: Arial, sans-serif; }
                    .schedule-item { margin-bottom: 15px; padding: 10px; border-left: 4px solid #3498db; }
                    .time-block { background-color: #e3f2fd; }
                </style>
            </head>
            <body>${scheduleContent}</body>
            </html>
        `], { type: 'text/html' });

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'daily_schedule.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    // Function to generate the prompt for the Gemini API
    function generatePrompt(activities, startTime, endTime, preferences) {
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

        return prompt;
    }

    // Function to call the Gemini API and generate the schedule
    async function generateScheduleWithGemini(prompt, apiKey) {
        // Note: In a real implementation, you would call the actual Gemini API here
        // For demonstration purposes, we'll simulate the API call with a mock response
        // In a real app, you would use the actual Gemini API endpoint

        // Simulating API delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Mock response - in a real implementation, this would come from the Gemini API
        // For now, we'll create a sample schedule based on the inputs
        const activityList = activitiesInput.value.split(',').map(activity => activity.trim()).filter(a => a);

        // Calculate time slots based on start/end times
        const schedule = [];
        const startHour = parseInt(startTimeInput.value.split(':')[0]);
        const startMinute = parseInt(startTimeInput.value.split(':')[1]);
        const endHour = parseInt(endTimeInput.value.split(':')[0]);
        const endMinute = parseInt(endTimeInput.value.split(':')[1]);

        // Convert to minutes since midnight
        let currentTime = startHour * 60 + startMinute;
        const endTimeMinutes = endHour * 60 + endMinute;

        // Distribute activities across the day
        for (let i = 0; i < activityList.length && currentTime < endTimeMinutes; i++) {
            const activity = activityList[i];

            // Estimate duration based on activity type (in minutes)
            let duration;
            if (activity.toLowerCase().includes('exercise') || activity.toLowerCase().includes('workout')) {
                duration = 45;
            } else if (activity.toLowerCase().includes('meeting') || activity.toLowerCase().includes('call')) {
                duration = 60;
            } else if (activity.toLowerCase().includes('lunch') || activity.toLowerCase().includes('dinner')) {
                duration = 45;
            } else if (activity.toLowerCase().includes('break')) {
                duration = 15;
            } else {
                duration = 60; // Default duration
            }

            // Check if we have enough time left in the day
            if (currentTime + duration > endTimeMinutes) {
                break;
            }

            // Format start and end times
            const startHours = Math.floor(currentTime / 60);
            const startMins = currentTime % 60;
            const endHours = Math.floor((currentTime + duration) / 60);
            const endMins = (currentTime + duration) % 60;

            const startTimeFormatted = `${startHours.toString().padStart(2, '0')}:${startMins.toString().padStart(2, '0')}`;
            const endTimeFormatted = `${endHours.toString().padStart(2, '0')}:${endMins.toString().padStart(2, '0')}`;

            schedule.push({
                time: `${startTimeFormatted} - ${endTimeFormatted}`,
                activity: activity
            });

            currentTime += duration;

            // Add a 5-minute buffer between activities
            currentTime += 5;
        }

        // Return the mock schedule
        // In a real implementation, this would be replaced with actual API response parsing
        return schedule;
    }

    // Function to display the generated schedule
    function displaySchedule(schedule) {
        if (schedule.length === 0) {
            scheduleDisplay.innerHTML = '<p>No activities scheduled. Please adjust your inputs.</p>';
            scheduleDisplay.style.display = 'block';
            placeholderText.style.display = 'none';
            return;
        }

        let scheduleHtml = '';

        schedule.forEach(item => {
            scheduleHtml += `
                <div class="schedule-item time-block">
                    <div class="time-range">${item.time}</div>
                    <div class="activity">${item.activity}</div>
                </div>
            `;
        });

        scheduleDisplay.innerHTML = scheduleHtml;
        scheduleDisplay.style.display = 'block';
        placeholderText.style.display = 'none';
    }

    // Function to call the backend API to generate the schedule
    async function generateScheduleWithBackend(activities, startTime, endTime, preferences) {
        // In a real implementation, this would call your backend API
        // The backend should use the gemini-2.5-flash model for faster processing
        const response = await fetch('/api/generate-schedule', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ activities, startTime, endTime, preferences })
        });

        if (!response.ok) {
            throw new Error(`Failed to generate schedule: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return data.schedule;
    }

    // Function to show loading indicator
    function showLoading() {
        loadingDiv.classList.remove('hidden');
        errorMessage.classList.add('hidden');
        generateBtn.disabled = true;
    }

    // Function to hide loading indicator
    function hideLoading() {
        loadingDiv.classList.add('hidden');
        generateBtn.disabled = false;
    }

    // Function to show error message
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
        loadingDiv.classList.add('hidden');
    }
});