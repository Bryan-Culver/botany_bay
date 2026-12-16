import { StyleSheet, Text, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Placeholder until the tabs, theme and translation files arrive in S01-6.
export default function HomeScreen() {
  const dark = useColorScheme() === 'dark';
  const color = dark ? '#F3F5F0' : '#1E2A20';

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: dark ? '#141A15' : '#FFFFFF' }]}>
      <Text accessibilityRole="header" style={[styles.title, { color }]}>
        Botany Bay
      </Text>
      <Text style={[styles.tagline, { color }]}>A great place to grow yourself.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
  title: { fontSize: 32, fontWeight: '600', textAlign: 'center' },
  tagline: { fontSize: 17, textAlign: 'center' },
});
