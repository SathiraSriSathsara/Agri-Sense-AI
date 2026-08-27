import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '../theme';

export function PredictScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}><Text style={styles.icon}>▥</Text></View>
      <Text style={styles.title}>Yield prediction</Text>
      <Text style={styles.text}>The yield prediction form will be added in the next phase.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, backgroundColor: colors.background },
  iconCircle: { width: 88, height: 88, borderRadius: 44, backgroundColor: colors.blueSurface, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg },
  icon: { color: colors.blue, fontSize: 42, fontWeight: '700' },
  title: { color: colors.text, fontSize: 22, fontWeight: '800', textAlign: 'center' },
  text: { color: colors.textMuted, fontSize: 15, lineHeight: 22, textAlign: 'center', marginTop: spacing.sm },
});
