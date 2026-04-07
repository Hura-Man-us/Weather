# WeatherFlow - Modern Weather Forecast Website

A beautiful, responsive weather forecast application inspired by Windows Weather App with glassmorphism design, real-time data, and interactive charts.

## Features

### 🎨 Design & UI
- **Glassmorphism Design**: Frosted glass effect with backdrop blur for a premium look
- **Dark Gradient Theme**: Purple-to-blue animated gradient background
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: Hover effects, transitions, and loading states
- **Modern Typography**: Poppins + Inter font pairing for visual hierarchy

### 🌤️ Weather Features
- **Current Weather Display**: Temperature, condition, feels-like, and detailed metrics
- **7-Day Forecast**: Daily weather cards with high/low temperatures
- **Hourly Timeline**: Scrollable hourly forecast for the next 24 hours
- **Interactive Charts**: Temperature trends, humidity, precipitation, and wind speed
- **Air Quality Index**: Real-time AQI data with pollutant levels
- **Sun Information**: Sunrise and sunset times with day length visualization

### 📍 Location Features
- **Auto-Detection**: Automatic geolocation using browser's Geolocation API
- **Location Search**: Search and add cities worldwide
- **Saved Locations**: Save favorite locations for quick access
- **Current Location**: Always know your current location weather

### ⚙️ User Preferences
- **Temperature Unit**: Toggle between Celsius and Fahrenheit
- **Wind Speed Unit**: Choose between km/h, mph, or m/s
- **Theme Toggle**: Switch between light and dark modes
- **Notifications**: Enable/disable weather alerts
- **Persistent Settings**: All preferences saved to localStorage

### 📊 Data Visualization
- **Temperature Chart**: Line chart showing high/low temperature trends
- **Humidity & Precipitation**: Bar chart combining humidity and precipitation data
- **Wind Speed Chart**: Line chart tracking wind speed patterns
- **Chart.js Integration**: Professional charts with responsive design

## Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4 with custom glassmorphism components
- **UI Components**: shadcn/ui with Radix UI
- **Charts**: Chart.js for data visualization
- **API**: Open-Meteo (free, no API key required)
- **State Management**: React Context API
- **Routing**: Wouter for client-side routing
- **Icons**: Lucide React

## API Integration

### Open-Meteo API
The app uses the free [Open-Meteo API](https://open-meteo.com/) which requires no authentication:

- **Weather Data**: Current conditions, hourly, and daily forecasts
- **Air Quality**: AQI and pollutant levels
- **Geocoding**: Location search and reverse geocoding
- **No Rate Limits**: Suitable for personal and commercial use

## Getting Started

### Installation
```bash
cd weather-forecast-app
pnpm install
```

### Development
```bash
pnpm run dev
```

The app will be available at `http://localhost:3000`

### Build
```bash
pnpm run build
```

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx              # Navigation sidebar
│   │   ├── CurrentWeather.tsx       # Current weather display
│   │   ├── ForecastCards.tsx        # 7-day forecast cards
│   │   ├── HourlyForecast.tsx       # Hourly timeline
│   │   ├── LocationSearch.tsx       # Location search bar
│   │   ├── TemperatureChart.tsx     # Temperature chart
│   │   ├── HumidityChart.tsx        # Humidity & precipitation chart
│   │   ├── WindChart.tsx            # Wind speed chart
│   │   ├── AirQuality.tsx           # Air quality display
│   │   ├── SettingsPanel.tsx        # Settings page
│   │   ├── WeatherMaps.tsx          # Maps placeholder
│   │   ├── MonthlyView.tsx          # Monthly view placeholder
│   │   └── ErrorDisplay.tsx         # Error messages
│   ├── contexts/
│   │   ├── WeatherContext.tsx       # Weather state management
│   │   └── ThemeContext.tsx         # Theme management
│   ├── lib/
│   │   ├── types.ts                 # TypeScript types
│   │   └── weatherService.ts        # Weather API service
│   ├── pages/
│   │   ├── Home.tsx                 # Main page
│   │   └── NotFound.tsx             # 404 page
│   ├── App.tsx                      # App entry point
│   ├── main.tsx                     # React entry point
│   └── index.css                    # Global styles
├── public/
│   └── favicon.ico
└── index.html
```

## Key Components

### Weather Context
Manages global weather state including:
- Current weather data
- Forecast data
- User settings
- Saved locations
- Loading and error states

### Weather Service
Handles API calls to Open-Meteo:
- `getWeatherData()`: Fetch current and forecast data
- `getAirQuality()`: Fetch air quality data
- `searchLocations()`: Search for cities
- `getCurrentLocation()`: Get user's geolocation
- `convertTemp()`: Convert temperature units
- `convertWindSpeed()`: Convert wind speed units

### Glassmorphism Components
Custom CSS classes for glassmorphic design:
- `.glass-card`: Large frosted glass card
- `.glass-card-sm`: Small frosted glass card
- `.gradient-bg`: Animated gradient background
- `.hover-lift`: Hover elevation effect
- `.skeleton-shimmer`: Loading skeleton animation

## Responsive Design

The app is fully responsive with breakpoints:
- **Mobile**: < 640px - Single column layout
- **Tablet**: 640px - 1024px - Two column layout
- **Desktop**: > 1024px - Full layout with sidebar

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Lazy loading of components
- Efficient chart rendering with Chart.js
- Debounced search input
- Memoized weather data
- CSS animations with GPU acceleration
- Responsive image loading

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- High contrast colors
- Focus indicators on buttons
- Screen reader friendly

## Future Enhancements

- Weather alerts and notifications
- Interactive weather maps (Mapbox/Google Maps)
- Historical weather data
- Weather radar integration
- Extended monthly forecasts
- Weather comparison between locations
- Dark mode animations
- PWA support with offline functionality

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Credits

- **Weather Data**: [Open-Meteo](https://open-meteo.com/)
- **UI Framework**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Chart.js](https://www.chartjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)

## Support

For issues, questions, or suggestions, please open an issue on the project repository.

---

**WeatherFlow v1.0** - Real-time weather forecasts with beautiful design
