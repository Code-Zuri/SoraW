import { useEffect, useState } from 'react';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export function useNotifications() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    Notifications.getPermissionsAsync().then((result) => {
      setEnabled(result.status === 'granted');
    });
  }, []);

  async function requestPermission() {
    const result = await Notifications.requestPermissionsAsync();
    const ok = result.status === 'granted';
    setEnabled(ok);
    return ok;
  }

  async function scheduleDailyWeatherNotification() {
    const ok = enabled || (await requestPermission());
    if (!ok) throw new Error('Permiso de notificaciones denegado.');

    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Clima diario',
        body: 'Revisa temperatura, viento y calidad del aire antes de salir.',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: 7,
        minute: 0,
      },
    });
  }

  async function sendActivityReminder() {
    const ok = enabled || (await requestPermission());
    if (!ok) throw new Error('Permiso de notificaciones denegado.');

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Actividad pausada',
        body: 'Guarda tu registro para revisar tus métricas después.',
      },
      trigger: null,
    });
  }

  return { enabled, requestPermission, scheduleDailyWeatherNotification, sendActivityReminder };
}
