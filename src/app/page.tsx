import { WeatherDashboard } from '@/components/WeatherDashboard';

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-8 md:py-12 bg-[#EBF3F6]">
      <div className="absolute inset-0 sky-gradient pointer-events-none opacity-40 h-[60vh]"></div>
      <div className="relative z-10">
        <WeatherDashboard />
        <footer className="mt-12 text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} SkyCast Weather. Clear skies ahead.</p>
        </footer>
      </div>
    </main>
  );
}
