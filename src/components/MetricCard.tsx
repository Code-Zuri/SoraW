import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';

type Props = { title: string; value: string; label?: string; icon: keyof typeof Ionicons.glyphMap; children?: React.ReactNode };

export default function MetricCard({ title, value, label, icon, children }: Props) {
  return (
    <View style={s.card}>
      <View style={s.row}>
        <Text style={s.title}>{title}</Text>
        <Ionicons name={icon} size={22} color={colors.text} />
      </View>
      {label && <Text style={s.badge}>{label}</Text>}
      <Text style={s.value}>{value}</Text>
      {children}
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: 24, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: '#303030' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: colors.text, fontSize: 16, letterSpacing: 1 },
  badge: { color: colors.text, backgroundColor: colors.pill, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, marginTop: 10, alignSelf: 'flex-start', fontSize: 11 },
  value: { color: colors.text, fontSize: 54, fontWeight: '300', marginTop: 35 },
});
