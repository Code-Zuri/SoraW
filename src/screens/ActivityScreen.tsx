import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';
import { formatMinutes, today } from '../utils/formatDate';
import { saveRecord } from '../storage/recordsStorage';
import { useWeather } from '../hooks/useWeather';
import { useNotifications } from '../hooks/useNotifications';
import { ActivityType } from '../types/activity';

const types: ActivityType[] = ['Caminata', 'Correr', 'Bicicleta'];

export default function ActivityScreen() {
  const { weather } = useWeather();
  const { sendActivityReminder } = useNotifications();
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [distance, setDistance] = useState(0);
  const [type, setType] = useState<ActivityType>('Caminata');

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((value) => value + 1);
      setDistance((value) => value + (type === 'Correr' ? 0.018 : type === 'Bicicleta' ? 0.035 : 0.012));
    }, 1000);
    return () => clearInterval(id);
  }, [running, type]);

  async function finish() {
    if (seconds < 5) {
      Alert.alert('Actividad', 'Inicia una actividad antes de guardar.');
      return;
    }

    setRunning(false);
    await saveRecord({
      id: Date.now().toString(),
      type,
      date: today(),
      duration: Math.max(1, Math.round(seconds / 60)),
      distance,
      temperature: weather.temp,
      weather: weather.description,
    });
    await sendActivityReminder().catch(() => null);
    Alert.alert('Guardado', 'Tu registro de actividad fue guardado.');
    setSeconds(0);
    setDistance(0);
  }

  return (
    <View style={s.container}>
      <Text style={s.label}>MODO ACTIVIDAD</Text>
      <Text style={s.time}>{formatMinutes(seconds)}</Text>
      <Text style={s.distance}>{distance.toFixed(2)} km</Text>

      <View style={s.typeRow}>
        {types.map((item) => (
          <TouchableOpacity key={item} onPress={() => setType(item)} style={[s.typeButton, type === item && s.typeActive]}>
            <Text style={s.typeText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={s.info}>
        <Text style={s.infoText}>Temp {weather.temp}°</Text>
        <Text style={s.infoText}>Viento {weather.wind} km/h</Text>
      </View>

      <TouchableOpacity style={[s.main, running && s.stop]} onPress={() => setRunning(!running)}>
        <Ionicons name={running ? 'pause-outline' : 'play-outline'} size={42} color={colors.text} />
        <Text style={s.btn}>{running ? 'Pausar' : 'Iniciar'}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={s.save} onPress={finish}>
        <Ionicons name="save-outline" size={22} color={colors.text} />
        <Text style={s.saveText}>Guardar registro</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 20, alignItems: 'center', justifyContent: 'center' },
  label: { color: colors.muted, letterSpacing: 2 },
  time: { color: colors.text, fontSize: 78, fontWeight: '200', marginTop: 18 },
  distance: { color: colors.text, fontSize: 34, fontWeight: '300' },
  typeRow: { flexDirection: 'row', gap: 8, marginTop: 20 },
  typeButton: { backgroundColor: colors.card, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8 },
  typeActive: { backgroundColor: colors.pill },
  typeText: { color: colors.text, fontSize: 12 },
  info: { flexDirection: 'row', gap: 10, marginVertical: 24 },
  infoText: { color: colors.text, backgroundColor: colors.card, padding: 10, borderRadius: 14 },
  main: { width: 150, height: 150, borderRadius: 75, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.line },
  stop: { backgroundColor: '#2b2020' },
  btn: { color: colors.text, fontSize: 18, marginTop: 6 },
  save: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 26, backgroundColor: colors.card2, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 22 },
  saveText: { color: colors.text, fontSize: 15 },
});
