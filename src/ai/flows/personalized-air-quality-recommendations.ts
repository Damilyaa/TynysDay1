
'use server';
/**
 * @fileOverview A personalized air quality recommendation AI agent.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  userProfile: z.object({
    city: z.string(),
    sensitivityLevel: z.enum(['low', 'medium', 'high']),
    respiratoryConditions: z.array(z.string()).optional(),
    defaultCommuteMode: z.enum(['walk', 'bike', 'car', 'publicTransport']),
  }),
  airQualityIndex: z.number(),
  pollutants: z.object({
    pm25: z.number().optional(),
    pm10: z.number().optional(),
    o3: z.number().optional(),
    no2: z.number().optional(),
    so2: z.number().optional(),
    co: z.number().optional(),
  }).optional(),
  locationActivity: z.string(),
  weatherConditions: z.string(),
  language: z.enum(['en', 'kk', 'ru']).default('en'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()),
  riskLevel: z.enum(['Low', 'Moderate', 'High', 'Very High']),
  explanation: z.string(),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedAirQualityRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedAirQualityRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI assistant specialized in air quality health advice.
  Provide personalized recommendations in the following language: {{{language}}}.

  User Profile:
  City: {{{userProfile.city}}}
  Sensitivity: {{{userProfile.sensitivityLevel}}}
  AQI: {{{airQualityIndex}}}
  Activity: {{{locationActivity}}}
  Weather: {{{weatherConditions}}}

  Respond with a risk level and clear, actionable steps in the requested language.`,
});

const personalizedAirQualityRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedAirQualityRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
