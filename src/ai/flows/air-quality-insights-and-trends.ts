'use server';
/**
 * @fileOverview Provides insights and trends about air quality exposure and symptoms for paid users.
 *
 * - `getAirQualityInsightsAndTrends` - A function that retrieves personalized insights and trends based on user data and air quality readings.
 * - `AirQualityInsightsAndTrendsInput` - The input type for the `getAirQualityInsightsAndTrends` function.
 * - `AirQualityInsightsAndTrendsOutput` - The return type for the `getAirQualityInsightsAndTrends` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AirQualityInsightsAndTrendsInputSchema = z.object({
  symptomLogs: z.array(
    z.object({
      date: z.string(),
      severity: z.number(),
      symptomType: z.string(),
      triggers: z.array(z.string()).optional(),
      notes: z.string().optional(),
    })
  ).describe('A list of symptom logs with date, severity, type, triggers, and notes.'),
  airQualityReadings: z.array(
    z.object({
      timestamp: z.string(),
      aqi: z.number(),
      pollutants: z.record(z.number()).optional(),
    })
  ).describe('A list of air quality readings with timestamp, AQI, and pollutants.'),
  userSensitivity: z.string().describe('The sensitivity level of the user (low, medium, high).'),
  respiratoryConditions: z.array(z.string()).optional().describe('A list of respiratory conditions the user has (e.g., asthma, allergies).'),
});
export type AirQualityInsightsAndTrendsInput = z.infer<typeof AirQualityInsightsAndTrendsInputSchema>;

const AirQualityInsightsAndTrendsOutputSchema = z.object({
  insights: z.array(
    z.string().describe('A personalized insight about the user\'s air quality exposure and symptoms.')
  ).describe('A list of personalized insights and trends.'),
  worstDay: z.string().optional().describe('The worst day this month based on air quality and symptoms.'),
  bestTime: z.string().optional().describe('The best time for outdoor activity today based on forecast minima.'),
  correlationHint: z.string().optional().describe('A simple correlation hint between symptoms and air quality.'),
});
export type AirQualityInsightsAndTrendsOutput = z.infer<typeof AirQualityInsightsAndTrendsOutputSchema>;

export async function getAirQualityInsightsAndTrends(input: AirQualityInsightsAndTrendsInput): Promise<AirQualityInsightsAndTrendsOutput> {
  return airQualityInsightsAndTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'airQualityInsightsAndTrendsPrompt',
  input: {schema: AirQualityInsightsAndTrendsInputSchema},
  output: {schema: AirQualityInsightsAndTrendsOutputSchema},
  prompt: `You are an AI assistant specialized in providing personalized insights and trends about air quality exposure and symptoms.

  Analyze the provided symptom logs, air quality readings, user sensitivity, and respiratory conditions to generate a list of actionable insights.

  Here's the user's sensitivity level: {{{userSensitivity}}}
  Here are the user's respiratory conditions: {{#if respiratoryConditions}}{{#each respiratoryConditions}}- {{{this}}}\n{{/each}}{{else}}None{{/if}}

  Here are the symptom logs:
  {{#each symptomLogs}}
  - Date: {{{date}}}, Severity: {{{severity}}}, Symptom: {{{symptomType}}}, Triggers: {{#if triggers}}{{#each triggers}}{{{this}}}, {{/each}}{{else}}None{{/if}}, Notes: {{{notes}}}
  {{/each}}

  Here are the air quality readings:
  {{#each airQualityReadings}}
  - Timestamp: {{{timestamp}}}, AQI: {{{aqi}}}, Pollutants: {{#each (lookup .) 'pollutants'}}{@key={{{@key}}}, value={{{this}}}}{{/each}}
  {{/each}}

  Based on this information, generate the following:
  1.  A list of 3-5 personalized insights in the insights field about the user's air quality exposure and symptoms, suggesting potential correlations and recommendations. Be concise.
  2.  A string representing the worst day this month in the worstDay field, considering both air quality and symptom severity. Format: YYYY-MM-DD
  3.  A string suggesting the best time for outdoor activity today based on forecast minima (if available) in the bestTime field.
  4.  A simple correlation hint between symptoms and air quality in the correlationHint field. For example: "Symptoms tend to be higher on days with higher AQI."

  Ensure the insights are tailored to the user's specific data and provide actionable recommendations.
  If there is not enough data to determine a response, then do not create one.
  Output in JSON format.
  `,
});

const airQualityInsightsAndTrendsFlow = ai.defineFlow(
  {
    name: 'airQualityInsightsAndTrendsFlow',
    inputSchema: AirQualityInsightsAndTrendsInputSchema,
    outputSchema: AirQualityInsightsAndTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
