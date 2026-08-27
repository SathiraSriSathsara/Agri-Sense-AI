import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing } from '../theme';

type SelectorProps = {
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  onChange: (value: string) => void;
};

export function Selector({ label, value, options, placeholder, onChange }: SelectorProps) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <Pressable accessibilityRole="button" style={styles.control} onPress={() => setOpen((current) => !current)}>
        <Text style={value ? styles.value : styles.placeholder}>{value || placeholder}</Text>
        <Text style={styles.chevron}>{open ? '⌃' : '⌄'}</Text>
      </Pressable>
      {open && (
        <View style={styles.options}>
          {options.map((option) => (
            <Pressable key={option} onPress={() => { onChange(option); setOpen(false); }} style={[styles.option, value === option && styles.optionSelected]}>
              <Text style={[styles.optionText, value === option && styles.optionTextSelected]}>{option}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md }, label: { color: colors.text, fontSize: 14, fontWeight: '600', marginBottom: 7 },
  control: { minHeight: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: colors.border, borderRadius: radii.sm, paddingHorizontal: 14 },
  value: { color: colors.text, fontSize: 16, flex: 1 }, placeholder: { color: colors.tabInactive, fontSize: 16, flex: 1 }, chevron: { color: colors.textMuted, fontSize: 20 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.sm },
  option: { borderWidth: 1, borderColor: colors.border, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: colors.white },
  optionSelected: { backgroundColor: colors.primary, borderColor: colors.primary }, optionText: { color: colors.textMuted, fontSize: 13 }, optionTextSelected: { color: colors.white, fontWeight: '700' },
});
