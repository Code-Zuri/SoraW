import { WeatherData } from '../types/weather';

export const weather: WeatherData = {
  city: 'Mi ciudad',
  temp: 18,
  feelsLike: 17,
  condition: 'cloudy',
  description: 'nubes suaves',
  humidity: 72,
  wind: 3.4,
  pressure: 1016,
  uv: 2,
  airQuality: 82,
  co2: 650,
  comfort: 72,
  forecast: [
    { time: '09:00', temp: 16, condition: 'cloudy' },
    { time: '10:00', temp: 18, condition: 'sunny' },
    { time: '11:00', temp: 19, condition: 'sunny' },
    { time: '12:00', temp: 20, condition: 'cloudy' },
    { time: '13:00', temp: 19, condition: 'rain' },
  ],
};
