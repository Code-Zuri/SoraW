import { useCallback, useEffect, useState } from 'react';
import { weather as fallbackWeather } from '../data/mockWeather';
import { getWeatherByLocation } from '../services/weatherService';
import { WeatherData } from '../types/weather';

export function useWeather() {
  const [weather, setWeather] = useState<WeatherData>(fallbackWeather);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [usingFallback, setUsingFallback] = useState(false);

  const loadWeather = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getWeatherByLocation();
      setWeather(data);
      setUsingFallback(false);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Ocurrió un error al cargar el clima.';
      setError(message);
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  return { weather, loading, error, usingFallback, reload: loadWeather };
}
