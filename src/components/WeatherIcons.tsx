import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudLightning, 
  Snowflake, 
  Droplets, 
  Wind, 
  Cloudy,
  AlertCircle
} from 'lucide-react';

export function WeatherIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case 'Sun': return <Sun className={className} />;
    case 'Cloud': return <Cloud className={className} />;
    case 'Cloudy': return <Cloudy className={className} />;
    case 'CloudRain': return <CloudRain className={className} />;
    case 'CloudLightning': return <CloudLightning className={className} />;
    case 'Snowflake': return <Snowflake className={className} />;
    case 'Droplets': return <Droplets className={className} />;
    case 'Wind': return <Wind className={className} />;
    default: return <Sun className={className} />;
  }
}
