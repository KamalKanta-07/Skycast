"use client";

import { useEffect, useState } from 'react';
import { adviseWeatherWisdom } from '@/ai/flows/weather-wisdom-advisor';
import { Sparkles, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import type { WeatherData } from '@/lib/weather-utils';

interface WeatherWisdomProps {
  weatherData: WeatherData;
}

export function WeatherWisdom({ weatherData }: WeatherWisdomProps) {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getAdvice() {
      setLoading(true);
      try {
        const result = await adviseWeatherWisdom({
          cityName: weatherData.cityName,
          currentConditions: {
            temperature: weatherData.currentConditions.temperature,
            feelsLike: weatherData.currentConditions.feelsLike,
            humidity: weatherData.currentConditions.humidity,
            windSpeed: weatherData.currentConditions.windSpeed,
            precipitation: weatherData.currentConditions.precipitation,
            weatherDescription: weatherData.currentConditions.weatherDescription,
          },
          forecast: weatherData.forecast.map(f => ({
            date: f.date,
            highTemp: f.highTemp,
            lowTemp: f.lowTemp,
            chanceOfPrecipitation: f.chanceOfPrecipitation,
            weatherDescription: f.weatherDescription,
          })),
        });
        setAdvice(result);
      } catch (error) {
        console.error("Failed to get weather wisdom:", error);
      } finally {
        setLoading(false);
      }
    }

    getAdvice();
  }, [weatherData]);

  return (
    <Card className="bg-gradient-to-br from-accent/30 to-primary/20 border-accent overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-white/50 p-2 rounded-full">
            {loading ? <Loader2 className="w-5 h-5 animate-spin text-primary" /> : <Sparkles className="w-5 h-5 text-primary" />}
          </div>
          <h3 className="font-semibold text-lg text-foreground">Weather Wisdom</h3>
        </div>
        {loading ? (
          <div className="space-y-2">
            <div className="h-4 bg-white/30 rounded w-3/4 animate-pulse"></div>
            <div className="h-4 bg-white/30 rounded w-1/2 animate-pulse"></div>
          </div>
        ) : (
          <p className="text-foreground/90 leading-relaxed italic">
            "{advice || "Checking my crystal ball for local advice..."}"
          </p>
        )}
      </CardContent>
    </Card>
  );
}
