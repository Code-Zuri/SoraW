import React from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import WeatherCard from '../components/WeatherCard';
import MetricCard from '../components/MetricCard';
import ForecastItem from '../components/ForecastItem';
import { colors } from '../styles/colors';
import { useWeather } from '../hooks/useWeather';
import { useNotifications } from '../hooks/useNotifications';

function Bars({ value }: { value: number }) {
  const total = 24;
  const active = Math.round((total * value) / 100);
  return <View style={s.bars}>{Array.from({ length: total }).map((_, i) => <View key={i} style={[s.bar, { opacity: i < active ? 1 : 0.12 }]} />)}</View>;
}

function Dots() {
  return <View style={s.dots}>{Array.from({ length: 84 }).map((_, i) => <View key={i} style={[s.dot, { opacity: i % 7 < Math.sin(i / 4) * 3 + 4 ? 1 : 0.14 }]} />)}</View>;
}

export default function HomeScreen() {
  const { weather, loading, error, usingFallback, reload } = useWeather();
  const { scheduleDailyWeatherNotification } = useNotifications();

  async function activateReminder() {
    try {
      await scheduleDailyWeatherNotification();
      Alert.alert('Notificaciones activadas', 'Recibirás un resumen diario del clima a las 7:00 a. m.');
    } catch (err) {
      Alert.alert('No se pudo activar', err instanceof Error ? err.message : 'Revisa los permisos de notificaciones.');
    }
  }

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
      <WeatherCard data={weather} />

      {loading && (
        <View style={s.statusBox}>
          <ActivityIndicator color={colors.text} />
          <Text style={s.statusText}>Cargando clima de tu ubicación...</Text>
        </View>
      )}

      {!!error && (
        <View style={s.errorBox}>
          <Ionicons name="alert-circle-outline" size={20} color={colors.text} />
          <Text style={s.errorText}>{error}</Text>
          <Pressable onPress={reload} style={s.retry}>
            <Text style={s.retryText}>Intentar de nuevo</Text>
          </Pressable>
        </View>
      )}

      {usingFallback && <Text style={s.note}>Mostrando datos de ejemplo mientras se recupera la conexión.</Text>}

      <View style={s.notificationRow}>
        <View>
          <Text style={s.notificationTitle}>Resumen diario</Text>
          <Text style={s.notificationSub}>Aviso a las 7:00 a. m.</Text>
        </View>
        <Pressable onPress={activateReminder} style={s.notifyButton}>
          <Ionicons name="notifications-outline" size={20} color={colors.text} />
        </Pressable>
      </View>

      <Text style={s.section}>Pronóstico por hora</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>{weather.forecast.map((x, i) => <ForecastItem key={`${x.time}-${i}`} item={x} />)}</ScrollView>

      <View style={s.grid}>
        <MetricCard title="CONFORT" value={`${weather.comfort}%`} label="DIARIO" icon="leaf-outline"><Bars value={weather.comfort} /></MetricCard>
        <MetricCard title="CO₂" value={`${weather.co2}`} label="ESTIMADO" icon="cloud-outline"><Text style={s.ppm}>PPM</Text><Dots /></MetricCard>
      </View>

      <View style={s.details}>
        <View style={s.detail}><Ionicons name="eye-outline" size={18} color={colors.text} /><Text style={s.detailText}>Aire {weather.airQuality}%</Text></View>
        <View style={s.detail}><Ionicons name="speedometer-outline" size={18} color={colors.text} /><Text style={s.detailText}>Presión {weather.pressure} hPa</Text></View>
        <View style={s.detail}><Ionicons name="thermometer-outline" size={18} color={colors.text} /><Text style={s.detailText}>Sensación {weather.feelsLike}°</Text></View>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 14 },
  content: { paddingBottom: 96 },
  section: { color: colors.text, fontSize: 18, marginVertical: 14 },
  grid: { marginTop: 14 },
  bars: { flexDirection: 'row', gap: 6, marginTop: 15 },
  bar: { width: 5, height: 56, borderRadius: 6, backgroundColor: colors.text },
  ppm: { position: 'absolute', top: 83, left: 126, color: colors.muted, fontSize: 18 },
  dots: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 12 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.text },
  details: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  detail: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.card, padding: 12, borderRadius: 18 },
  detailText: { color: colors.text, fontSize: 12 },
  statusBox: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.card, borderRadius: 18, padding: 12, marginTop: 12 },
  statusText: { color: colors.text, fontSize: 12 },
  errorBox: { backgroundColor: '#2b2020', borderRadius: 20, padding: 14, marginTop: 12, gap: 8 },
  errorText: { color: colors.text, fontSize: 12, lineHeight: 17 },
  retry: { backgroundColor: colors.card2, alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14 },
  retryText: { color: colors.text, fontSize: 12 },
  note: { color: colors.muted, fontSize: 11, marginTop: 8 },
  notificationRow: { marginTop: 14, backgroundColor: colors.card, borderRadius: 22, padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  notificationTitle: { color: colors.text, fontSize: 15, fontWeight: '600' },
  notificationSub: { color: colors.muted, fontSize: 12, marginTop: 3 },
  notifyButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.card2, alignItems: 'center', justifyContent: 'center' },
});
