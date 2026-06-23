import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WeatherData } from '../types/weather';
import { iconFor } from '../utils/weatherIcons';
import { currentDateLabel, currentTime } from '../utils/formatDate';
import { colors } from '../styles/colors';

export default function WeatherCard({ data }: { data: WeatherData }) {
  return (
    <View style={s.card}>
      <View style={s.top}>
        <View>
          <Text style={s.city}>{data.city}</Text>
          <Text style={s.date}>{currentDateLabel()} · {currentTime()}</Text>
        </View>
        <Ionicons name="location-outline" size={24} color={colors.text} />
      </View>

      <View style={s.middle}>
        <Text style={s.temp}>{data.temp}°</Text>
        <View style={s.iconBox}>
          <Ionicons name={iconFor(data.condition) as keyof typeof Ionicons.glyphMap} size={34} color={colors.text} />
          <Text style={s.small}>{data.description}</Text>
        </View>
      </View>

      <Text style={s.phrase}>Clima para tu día</Text>
      <View style={s.metrics}>
        <Text style={s.pill}>Viento {data.wind} km/h</Text>
        <Text style={s.pill}>Humedad {data.humidity}%</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: { borderRadius: 32, padding: 20, minHeight: 310, backgroundColor: '#23313a', overflow: 'hidden', borderWidth: 1, borderColor: '#45545c' },
  top: { flexDirection: 'row', justifyContent: 'space-between' },
  city: { color: colors.text, fontSize: 18, fontWeight: '600' },
  date: { color: '#d0d0d0', fontSize: 11, marginTop: 4, textTransform: 'capitalize' },
  middle: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 25 },
  temp: { color: colors.text, fontSize: 82, fontWeight: '200' },
  iconBox: { alignItems: 'center', maxWidth: 96 },
  small: { color: colors.text, fontSize: 12, textAlign: 'center', marginTop: 6, textTransform: 'capitalize' },
  phrase: { color: colors.text, fontSize: 34, fontWeight: '300', lineHeight: 38, marginTop: 10 },
  metrics: { flexDirection: 'row', gap: 8, marginTop: 24, flexWrap: 'wrap' },
  pill: { color: colors.text, backgroundColor: 'rgba(255,255,255,.18)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, fontSize: 12 },
});
