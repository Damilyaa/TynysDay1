# **App Name**: BreatheEasy

## Core Features:

- Air Quality Monitoring: Display current AQI, pollutant levels, and a 24/72-hour forecast based on subscription level. Integrates with an air-quality API and includes caching.
- Personalized Risk Assessment: Calculates a respiratory risk level (Low, Moderate, High, Very High) based on user profile (sensitivity, conditions) and current air quality.  Provides tailored recommendations.
- Smart Alerting: Sends push notifications when AQI or PM2.5 exceed user-defined thresholds or when a dangerous forecast is detected.  Allows quiet hours and frequency limits.
- Symptom Logging & Calendar: Enables users to log symptoms (severity, type, triggers, notes) in a calendar. Displays symptom trends and correlations with air quality. Offers CSV export for paid users.
- Clean Route Comparison: Compares 2-3 route options (fastest, balanced, cleanest) between a start and end point, showing duration, distance, and an exposure score, favoring lower exposures.
- Subscription Management: Implements free, trial, and paid subscription tiers.  The "Plan" screen will show current plan status, trial days remaining, and upgrade options, and selectively enable functionality.
- AI-Powered Recommendation Tool: Uses machine learning to suggest personalized recommendations and insights on better days and times. The tool factors in air quality, location activity, weather conditions, and other environmental factors.

## Style Guidelines:

- Primary color: Light green (#90EE90), reflecting the theme of clean air and health.
- Background color: Very light green (#F0FFF0), almost white, provides a clean and unobtrusive backdrop.
- Accent color: Soft blue (#ADD8E6) for interactive elements and alerts, offering a calm and reassuring feel.
- Body and headline font: 'PT Sans', a modern, slightly warm sans-serif, for readability and approachability.
- Simple, clear icons to represent air quality parameters, risk levels, and symptoms. Color-coded for quick recognition.
- Card-based layout for AQI/risk information, forecast previews, and route options, promoting a clean and organized presentation.
- Subtle animations for loading states, data updates, and transitions between screens, enhancing the user experience without being distracting.