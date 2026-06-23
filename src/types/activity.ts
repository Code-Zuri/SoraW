export type ActivityType = 'Caminata' | 'Correr' | 'Bicicleta';

export type ActivityRecord = {
  id: string;
  type: ActivityType;
  date: string;
  duration: number;
  distance: number;
  temperature: number;
  weather: string;
};
