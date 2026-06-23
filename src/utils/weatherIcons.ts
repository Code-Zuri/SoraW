import { WeatherCondition } from '../types/weather';

export const iconFor = (condition: WeatherCondition) =>
  ({
    sunny: 'sunny-outline',
    cloudy: 'cloud-outline',
    rain: 'rainy-outline',
    storm: 'thunderstorm-outline',
    foggy: 'partly-sunny-outline',
  }[condition]);
