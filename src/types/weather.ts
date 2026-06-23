export type WeatherCondition = 'sunny' | 'cloudy' | 'rain' | 'storm' | 'foggy';

export type HourForecast = {
  time: string;
  temp: number;
  condition: WeatherCondition;
};

export type WeatherData = {
  city: string;
  temp: number;
  feelsLike: number;
  condition: WeatherCondition;
  description: string;
  humidity: number;
  wind: number;
  pressure: number;
  uv: number;
  airQuality: number;
  co2: number;
  comfort: number;
  forecast: HourForecast[];
};

export type WeatherError = {
  title: string;
  message: string;
};
