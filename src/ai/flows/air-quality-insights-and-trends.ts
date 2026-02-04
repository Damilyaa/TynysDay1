
'use server';
/**
 * @fileOverview Provides insights and trends about air quality exposure and symptoms.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AirQualityInsightsAndTrendsInputSchema = z.object({
  symptomLogs: z.array(
    z.object({
      date: z.string(),
      severity: z.number(),
      symptomType: z.string(),
      notes: z.string().optional(),
    })
  ),
  airQualityReadings: z.array(
    z.object({
      timestamp: z.string(),
      aqi: z.number(),
    })
  ),
  userSensitivity: z.string(),
  language: z.enum(['en', 'kk', 'ru']).default('en'),
});
export type AirQualityInsightsAndTrendsInput = z.infer<typeof AirQualityInsightsAndTrendsInputSchema>;

const AirQualityInsightsAndTrendsOutputSchema = z.object({
  insights: z.array(z.string()),
  worstDay: z.string().optional(),
  correlationHint: z.string().optional(),
});
export type AirQualityInsightsAndTrendsOutput = z.infer<typeof AirQualityInsightsAndTrendsOutputSchema>;

export async function getAirQualityInsightsAndTrends(input: AirQualityInsightsAndTrendsInput): Promise<AirQualityInsightsAndTrendsOutput> {
  return airQualityInsightsAndTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'airQualityInsightsAndTrendsPrompt',
  input: {schema: AirQualityInsightsAndTrendsInputSchema},
  output: {schema: AirQualityInsightsAndTrendsOutputSchema},
  prompt: `Analyze symptom logs and air quality data. 
  Generate the response in the following language: {{{language}}}.

  Sensitivity: {{{userSensitivity}}}
  Logs:
  {{#each symptomLogs}}
  - Date: {{{date}}}, Sev: {{{severity}}}, Type: {{{symptomType}}}
  {{/each}}

  Provide:
  1. 3 insights about correlations.
  2. The worst day this month.
  3. A short correlation hint.
  
  Everything must be in {{{language}}}.`,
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
