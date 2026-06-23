import * as Location from 'expo-location';
import { WeatherCondition, WeatherData } from '../types/weather';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.openweathermap.org/data/2.5';
const API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_KEY;

type Coordinates = { latitude: number; longitude: number };

type CurrentResponse = {
  name: string;
  main: { temp: number; feels_like: number; humidity: number; pressure: number };
  weather: { main: string; description: string }[];
  wind: { speed: number };
};

type ForecastResponse = {
  list: Array<{
    dt_txt: string;
    main: { temp: number };
    weather: { main: string }[];
  }>;
};

type AirResponse = {
  list?: Array<{
    main: { aqi: number };
    components: { co?: number; no2?: number; pm2_5?: number; pm10?: number };
  }>;
};

function mapCondition(value?: string): WeatherCondition {
  const main = (value ?? '').toLowerCase();
  if (main.includes('clear')) return 'sunny';
  if (main.includes('rain') || main.includes('drizzle')) return 'rain';
  if (main.includes('thunder')) return 'storm';
  if (main.includes('mist') || main.includes('fog') || main.includes('haze')) return 'foggy';
  return 'cloudy';
}

function aqiToPercent(aqi?: number) {
  if (!aqi) return 78;
  return Math.max(10, Math.min(100, 110 - aqi * 18));
}

function estimateCO2(air?: AirResponse) {
  const components = air?.list?.[0]?.components;
  const co = components?.co ?? 300;
  const pm = components?.pm2_5 ?? 5;
  return Math.round(420 + co / 10 + pm * 4);
}

function comfortScore(temp: number, humidity: number, wind: number, airQuality: number) {
  const tempScore = Math.max(0, 100 - Math.abs(temp - 22) * 5);
  const humidityScore = Math.max(0, 100 - Math.abs(humidity - 50));
  const windScore = Math.max(0, 100 - wind * 5);
  return Math.round(tempScore * 0.42 + humidityScore * 0.22 + windScore * 0.16 + airQuality * 0.2);
}

async function requestJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('No se pudo conectar con OpenWeather.');
  }
  return response.json();
}

export async function getUserCoordinates(): Promise<Coordinates> {
  const permission = await Location.requestForegroundPermissionsAsync();

  if (permission.status !== 'granted') {
    throw new Error('Permiso de ubicación denegado. Activa la ubicación para ver el clima de tu ciudad.');
  }

  const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  };
}

export async function getWeatherByLocation(): Promise<WeatherData> {
  if (!API_KEY) {
    throw new Error('Falta EXPO_PUBLIC_OPENWEATHER_KEY en el archivo .env.');
  }

  const { latitude, longitude } = await getUserCoordinates();
  const params = `lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric&lang=es`;

  const [current, forecast, air] = await Promise.all([
    requestJson<CurrentResponse>(`${API_URL}/weather?${params}`),
    requestJson<ForecastResponse>(`${API_URL}/forecast?${params}`),
    requestJson<AirResponse>(`${API_URL}/air_pollution?lat=${latitude}&lon=${longitude}&appid=${API_KEY}`),
  ]);

  const airQuality = aqiToPercent(air.list?.[0]?.main.aqi);
  const co2 = estimateCO2(air);
  const windKmh = Math.round(current.wind.speed * 3.6);
  const temp = Math.round(current.main.temp);
  const humidity = current.main.humidity;

  return {
    city: current.name || 'Mi ubicación',
    temp,
    feelsLike: Math.round(current.main.feels_like),
    condition: mapCondition(current.weather[0]?.main),
    description: current.weather[0]?.description ?? 'clima actual',
    humidity,
    wind: windKmh,
    pressure: current.main.pressure,
    uv: 3,
    airQuality,
    co2,
    comfort: comfortScore(temp, humidity, windKmh, airQuality),
    forecast: forecast.list.slice(0, 8).map((item) => ({
      time: item.dt_txt.slice(11, 16),
      temp: Math.round(item.main.temp),
      condition: mapCondition(item.weather[0]?.main),
    })),
  };
}
