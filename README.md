# Skycast - Weather Forecast Application

Skycast is an innovative weather forecasting application built with Next.js, featuring AI-powered weather insights and intuitive visualization of meteorological data.

## Features

- Real-time weather data visualization
- Interactive weather dashboard
- AI-powered weather wisdom advisor
- Responsive design with modern UI components
- Weather icons and forecasts
- Integration with Google Cloud services

## Tech Stack

- **Framework**: Next.js 14+
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **AI Integration**: Genkit AI Framework
- **Deployment**: Firebase/Google Cloud
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd skycast
   ```

3. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

4. Set up environment variables:
   Create a `.env` file in the root directory and add your environment variables as defined in `.env.example`.

5. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── ai/                 # AI flows and integrations
├── app/                # Next.js app router pages
├── components/         # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   └── WeatherDashboard.tsx # Main weather dashboard
├── hooks/              # Custom React hooks
└── lib/                # Utility functions and constants
```

## Key Components

- **Weather Dashboard**: Interactive dashboard displaying current weather conditions and forecasts
- **Weather Wisdom Advisor**: AI-powered component providing weather insights and recommendations
- **Responsive UI**: Mobile-first design with responsive components

## Environment Variables

The application uses several environment variables for API keys and configuration. Check the `.env` file for required variables.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with Next.js and powered by Google Cloud
- UI components from Shadcn/ui
- Weather data integration
- AI capabilities powered by Genkit
