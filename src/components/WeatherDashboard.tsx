"use client";

import { useState, useEffect } from 'react';
import { Search, MapPin, Wind, Droplets, Thermometer, CloudRain, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { fetchWeatherData, type WeatherData } from '@/lib/weather-utils';
import { WeatherIcon } from './WeatherIcons';
import { WeatherWisdom } from './WeatherWisdom';
import { format } from 'date-fns';

export function WeatherDashboard() {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('San Francisco');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadWeather = async (cityName: string) => {
    setLoading(true);
    try {
      const data = await fetchWeatherData(cityName);
      setWeather(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather(city);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      setCity(search.trim());
      loadWeather(search.trim());
      setSearch('');
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-xl text-white">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">SkyCast</h1>
            <p className="text-sm text-muted-foreground">{weather?.cityName || 'Finding City...'}</p>
          </div>
        </div>
        
        <form onSubmit={handleSearch} className="flex w-full md:w-auto gap-2">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search global cities..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-white/50 border-none shadow-sm focus-visible:ring-primary h-11 rounded-xl"
            />
          </div>
          <Button type="submit" className="h-11 rounded-xl px-6 bg-primary hover:bg-primary/90">
            Search
          </Button>
        </form>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
          <p className="text-muted-foreground animate-pulse">Gathering weather data...</p>
        </div>
      ) : weather ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          
          {/* Current Weather Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-xl bg-gradient-to-br from-white to-blue-50/50 overflow-hidden relative">
              <div className="absolute top-[-20%] right-[-10%] opacity-10 pointer-events-none">
                 <WeatherIcon name={weather.currentConditions.icon} className="w-64 h-64 text-primary" />
              </div>
              <CardContent className="p-8">
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <h2 className="text-4xl font-bold text-foreground mb-1">{weather.currentConditions.temperature}°C</h2>
                    <p className="text-muted-foreground font-medium">{weather.currentConditions.weatherDescription}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Feels like {weather.currentConditions.feelsLike}°C
                    </p>
                  </div>
                  <div className="bg-primary/10 p-4 rounded-3xl">
                    <WeatherIcon name={weather.currentConditions.icon} className="w-12 h-12 text-primary" />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/80 shadow-sm border border-white">
                    <Droplets className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Humidity</p>
                      <p className="font-semibold text-sm">{weather.currentConditions.humidity}%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/80 shadow-sm border border-white">
                    <Wind className="w-5 h-5 text-cyan-500" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Wind</p>
                      <p className="font-semibold text-sm">{weather.currentConditions.windSpeed} km/h</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/80 shadow-sm border border-white">
                    <CloudRain className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Precip</p>
                      <p className="font-semibold text-sm">{weather.currentConditions.precipitation}%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/80 shadow-sm border border-white">
                    <Thermometer className="w-5 h-5 text-orange-500" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Temp</p>
                      <p className="font-semibold text-sm">{weather.currentConditions.temperature}°C</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {weather.forecast.map((day, idx) => (
                <Card key={idx} className="border-none shadow-md hover:shadow-lg transition-all duration-300 bg-white/80 backdrop-blur-sm group">
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <p className="text-xs font-bold text-muted-foreground mb-3">{format(new Date(day.date), 'EEE')}</p>
                    <div className="bg-primary/5 p-3 rounded-2xl mb-3 group-hover:scale-110 transition-transform">
                      <WeatherIcon name={day.icon} className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-bold text-foreground">{day.highTemp}°</span>
                      <span className="text-xs font-medium text-muted-foreground">{day.lowTemp}°</span>
                    </div>
                    <div className="mt-3 pt-3 border-t w-full">
                       <p className="text-[10px] text-blue-500 font-bold">{day.chanceOfPrecipitation}% Rain</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-6">
            <WeatherWisdom weatherData={weather} />
            
            <Card className="border-none shadow-lg bg-white/60">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold text-foreground flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" /> Recent Cities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {['London', 'New York', 'Tokyo', 'Sydney'].map((c) => (
                  <Button 
                    key={c} 
                    variant="ghost" 
                    className="w-full justify-start font-medium text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-lg h-9 text-xs"
                    onClick={() => {
                      setCity(c);
                      loadWeather(c);
                    }}
                  >
                    {c}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

        </div>
      ) : (
        <div className="text-center py-20 bg-white/50 rounded-3xl border border-dashed border-muted-foreground/30">
          <p className="text-muted-foreground">No data available for this city.</p>
        </div>
      )}
    </div>
  );
}
