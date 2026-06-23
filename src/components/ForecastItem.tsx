import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HourForecast } from '../types/weather';
import { iconFor } from '../utils/weatherIcons';
import { colors } from '../styles/colors';

export default function ForecastItem({ item }: { item: HourForecast }) {
  return (
    <View style={s.box}>
      <Ionicons name={iconFor(item.condition) as keyof typeof Ionicons.glyphMap} size={20} color={colors.text} />
      <Text style={s.time}>{item.time}</Text>
      <Text style={s.temp}>{item.temp}°</Text>
    </View>
  );
}

const s = StyleSheet.create({
  box: { width: 72, backgroundColor: colors.card2, borderRadius: 22, padding: 12, alignItems: 'center', marginRight: 10 },
  time: { color: colors.muted, fontSize: 10, marginTop: 8 },
  temp: { color: colors.text, fontSize: 18, marginTop: 5 },
});
