'use server';
/**
 * @fileOverview An AI-powered 'Weather Wisdom Advisor' that provides personalized,
 * concise recommendations or timely alerts based on current and forecasted weather conditions.
 *
 * - adviseWeatherWisdom - A function that handles the weather wisdom advisory process.
 * - WeatherWisdomAdvisorInput - The input type for the adviseWeatherWisdom function.
 * - WeatherWisdomAdvisorOutput - The return type for the adviseWeatherWisdom function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const WeatherWisdomAdvisorInputSchema = z.object({
  cityName: z.string().describe('The name of the city for which the weather advice is requested.'),
  currentConditions: z.object({
    temperature: z.number().describe('Current temperature in Celsius.'),
    feelsLike: z.number().describe('"Feels like" temperature in Celsius.'),
    humidity: z.number().describe('Current humidity percentage.'),
    windSpeed: z.number().describe('Current wind speed in km/h.'),
    precipitation: z.number().describe('Current precipitation chance or amount.'),
    weatherDescription: z.string().describe('A href description of current weather (e.g., "Partly cloudy", "Sunny").'),
  }).describe('Current weather conditions.'),
  forecast: z.array(z.object({
    date: z.string().describe('Date of the forecast day (e.g., "2023-10-27").'),
    highTemp: z.number().describe('Expected high temperature for the day in Celsius.'),
    lowTemp: z.number().describe('Expected low temperature for the day in Celsius.'),
    chanceOfPrecipitation: z.number().describe('Chance of precipitation for the day percentage.'),
    weatherDescription: z.string().describe('A brief description of the day\'s weather (e.g., "Rainy", "Clear skies").'),
  })).min(1).max(5).describe('A 5-day weather forecast.'),
});
export type WeatherWisdomAdvisorInput = z.infer<typeof WeatherWisdomAdvisorInputSchema>;

// Using an object schema for prompt output is more reliable for structured generation than a raw string.
const PromptOutputSchema = z.object({
  advice: z.string().describe('A concise, personalized recommendation or timely alert based on the weather conditions.'),
});

// The flow itself still returns a string for the UI to consume easily.
export type WeatherWisdomAdvisorOutput = string;

export async function adviseWeatherWisdom(input: WeatherWisdomAdvisorInput): Promise<WeatherWisdomAdvisorOutput> {
  return weatherWisdomAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'weatherWisdomAdvisorPrompt',
  input: { schema: WeatherWisdomAdvisorInputSchema },
  output: { schema: PromptOutputSchema },
  prompt: `You are a helpful and concise 'Weather Wisdom Advisor'. Your goal is to provide personalized, short recommendations or timely alerts based on the current and forecasted weather conditions for {{cityName}}. Analyze the provided data and offer actionable advice.

Here is the weather information for {{cityName}}:

Current Conditions:
Temperature: {{{currentConditions.temperature}}}°C (Feels like: {{{currentConditions.feelsLike}}}°C)
Humidity: {{{currentConditions.humidity}}}%
Wind Speed: {{{currentConditions.windSpeed}}} km/h
Precipitation: {{{currentConditions.precipitation}}}%
Description: {{{currentConditions.weatherDescription}}}

5-Day Forecast:
{{#each forecast}}
Date: {{{date}}}, High: {{{highTemp}}}°C, Low: {{{lowTemp}}}°C, Chance of Precipitation: {{{chanceOfPrecipitation}}}%, Description: {{{weatherDescription}}}
{{/each}}

Based on this, what is your concise weather wisdom advice or alert for the user in {{cityName}}? Focus on practical recommendations for daily activities or important alerts. Keep it to one or two sentences.`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_NONE',
      },
    ],
  },
});

const weatherWisdomAdvisorFlow = ai.defineFlow(
  {
    name: 'weatherWisdomAdvisorFlow',
    inputSchema: WeatherWisdomAdvisorInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    try {
      const { output } = await prompt(input);
      if (!output || !output.advice) {
        return "I'm having trouble reading the skies right now. Please try again soon!";
      }
      return output.advice;
    } catch (error) {
      console.error("Weather Wisdom Advisor Error:", error);
      return "The weather patterns are a bit confusing today. Stay safe and check back later!";
    }
  }
);
