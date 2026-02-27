import { format, addDays } from 'date-fns';

export interface WeatherData {
  cityName: string;
  currentConditions: {
    temperature: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    precipitation: number;
    weatherDescription: string;
    icon: string;
  };
  forecast: Array<{
    date: string;
    highTemp: number;
    lowTemp: number;
    chanceOfPrecipitation: number;
    weatherDescription: string;
    icon: string;
  }>;
}

const DESCRIPTIONS = [
  { text: 'Sunny', icon: 'Sun' },
  { text: 'Partly Cloudy', icon: 'Cloud' },
  { text: 'Overcast', icon: 'Cloudy' },
  { text: 'Light Rain', icon: 'CloudRain' },
  { text: 'Heavy Rain', icon: 'CloudRain' },
  { text: 'Scattered Showers', icon: 'Droplets' },
  { text: 'Snowy', icon: 'Snowflake' },
  { text: 'Thunderstorm', icon: 'CloudLightning' },
];

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export async function fetchWeatherData(cityName: string): Promise<WeatherData> {
  // Simulate API latency
  await new Promise((resolve) => setTimeout(resolve, 800));

  const cityHash = cityName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const baseTemp = 15 + (cityHash % 15);
  
  const currentDesc = DESCRIPTIONS[cityHash % DESCRIPTIONS.length];

  const forecast = Array.from({ length: 5 }).map((_, i) => {
    const daySeed = cityHash + i;
    const desc = DESCRIPTIONS[daySeed % DESCRIPTIONS.length];
    return {
      date: format(addDays(new Date(), i + 1), 'yyyy-MM-dd'),
      highTemp: baseTemp + getRandomInt(0, 5),
      lowTemp: baseTemp - getRandomInt(5, 10),
      chanceOfPrecipitation: getRandomInt(0, 100),
      weatherDescription: desc.text,
      icon: desc.icon,
    };
  });

  return {
    cityName,
    currentConditions: {
      temperature: baseTemp,
      feelsLike: baseTemp - 2,
      humidity: 45 + (cityHash % 30),
      windSpeed: 5 + (cityHash % 15),
      precipitation: getRandomInt(0, 20),
      weatherDescription: currentDesc.text,
      icon: currentDesc.icon,
    },
    forecast,
  };
}
