export const formatMinutes = (seconds: number) =>
  `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;

export const today = () => new Date().toISOString().slice(0, 10);

export const currentTime = () =>
  new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });

export const currentDateLabel = () =>
  new Date().toLocaleDateString('es-MX', { weekday: 'long', day: '2-digit', month: 'short' });
