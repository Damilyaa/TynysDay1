'use server';
/**
 * @fileOverview A personalized air quality recommendation AI agent.
 *
 * - getPersonalizedRecommendations - A function that generates personalized air quality recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  userProfile: z.object({
    city: z.string().describe('The user\u0027s city.'),
    sensitivityLevel: z
      .enum(['low', 'medium', 'high'])
      .describe('The user\u0027s sensitivity level to air pollution.'),
    respiratoryConditions: z
      .array(z.string())
      .optional()
      .describe('A list of the user\u0027s respiratory conditions.'),
    defaultCommuteMode: z
      .enum(['walk', 'bike', 'car', 'publicTransport'])
      .describe('The user\u0027s default mode of transportation.'),
  }).describe('The user profile information.'),
  airQualityIndex: z.number().describe('The current air quality index (AQI).'),
  pollutants: z
    .object({
      pm25: z.number().optional().describe('PM2.5 concentration.'),
      pm10: z.number().optional().describe('PM10 concentration.'),
      o3: z.number().optional().describe('Ozone concentration.'),
      no2: z.number().optional().describe('Nitrogen dioxide concentration.'),
      so2: z.number().optional().describe('Sulfur dioxide concentration.'),
      co: z.number().optional().describe('Carbon monoxide concentration.'),
    })
    .optional()
    .describe('The current air pollutants.'),
  locationActivity: z.string().describe('The location and activity of the user.'),
  weatherConditions: z.string().describe('The current weather conditions.'),
  otherEnvironmentalFactors: z
    .string()
    .optional()
    .describe('Other environmental factors affecting air quality.'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('A list of personalized recommendations to reduce air pollution exposure.'),
  riskLevel: z.enum(['Low', 'Moderate', 'High', 'Very High']).describe('The user\u0027s risk level.'),
  explanation: z.string().describe('An explanation of the risk level and recommendations.'),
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
  prompt: `You are an AI assistant specializing in providing personalized recommendations to reduce exposure to air pollution.

  Based on the user's profile, current air quality, location activity, weather conditions and other environmental factors, provide a list of actionable recommendations and a risk level assessment.

  User Profile:
  City: {{{userProfile.city}}}
  Sensitivity Level: {{{userProfile.sensitivityLevel}}}
  Respiratory Conditions: {{#if userProfile.respiratoryConditions}}{{#each userProfile.respiratoryConditions}}- {{{this}}}\n{{/each}}{{else}}None{{/if}}
  Commute Mode: {{{userProfile.defaultCommuteMode}}}

  Current Air Quality:
  AQI: {{{airQualityIndex}}}
  Pollutants: {{#if pollutants}}
    {{#if pollutants.pm25}}PM2.5: {{{pollutants.pm25}}} µg/m³{{/if}}
    {{#if pollutants.pm10}}PM10: {{{pollutants.pm10}}} µg/m³{{/if}}
    {{#if pollutants.o3}}O3: {{{pollutants.o3}}} ppm{{/if}}
    {{#if pollutants.no2}}NO2: {{{pollutants.no2}}} ppm{{/if}}
    {{#if pollutants.so2}}SO2: {{{pollutants.so2}}} ppm{{/if}}
    {{#if pollutants.co}}CO: {{{pollutants.co}}} ppm{{/if}}
  {{else}}Not available{{/if}}

  Location and Activity: {{{locationActivity}}}
  Weather Conditions: {{{weatherConditions}}}
  Other Environmental Factors: {{#if otherEnvironmentalFactors}}{{{otherEnvironmentalFactors}}}{{else}}None{{/if}}

  Respond in the following format:
  Risk Level: [Low, Moderate, High, Very High]
  Explanation: [A short explanation of the risk level based on the provided data.]
  Recommendations: [A list of personalized recommendations to reduce exposure to air pollution.]`,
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
