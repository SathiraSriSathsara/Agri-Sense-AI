import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing } from '../theme';

type ActionCardProps = {
  title: string;
  subtitle: string;
  icon: string;
  variant: 'green' | 'blue';
  onPress: () => void;
};

export function ActionCard({ title, subtitle, icon, variant, onPress }: ActionCardProps) {
  const isGreen = variant === 'green';
  const accent = isGreen ? colors.primary : colors.blue;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: isGreen ? colors.greenSurface : colors.blueSurface,
          borderColor: isGreen ? colors.greenBorder : colors.blueBorder,
          opacity: pressed ? 0.82 : 1,
        },
      ]}
    >
      <View style={[styles.iconBox, { backgroundColor: accent }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <View style={styles.copy}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <View style={[styles.arrow, { backgroundColor: accent }]}>
        <Text style={styles.arrowText}>→</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 150,
    borderWidth: 1,
    borderRadius: radii.lg,
    padding: spacing.lg,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  icon: { fontSize: 25 },
  copy: { paddingRight: 52 },
  title: { color: colors.text, fontSize: 21, fontWeight: '800', marginBottom: spacing.xs },
  subtitle: { color: colors.textMuted, fontSize: 14, lineHeight: 20 },
  arrow: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: { color: colors.white, fontSize: 22, lineHeight: 24, fontWeight: '600' },
});
