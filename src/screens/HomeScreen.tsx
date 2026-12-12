import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { PlaceholderScreen } from '../components/PlaceholderScreen';
import { useMasterDataStore } from '../store/masterDataStore';
import { colors } from '../theme/colors';

/**
 * The requirement-post feed arrives with SIL-33. Until then Home proves the
 * Screen → Store → Service → Repository chain by loading the system-type list.
 */
export function HomeScreen() {
  const status = useMasterDataStore((s) => s.status);
  const error = useMasterDataStore((s) => s.error);
  const systemTypes = useMasterDataStore((s) => s.systemTypes);
  const load = useMasterDataStore((s) => s.load);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <PlaceholderScreen title="Home" description="Open requirement posts will appear here.">
      <View style={styles.card}>
        <Text style={styles.cardTitle}>System types</Text>
        {status === 'loading' && <ActivityIndicator accessibilityLabel="Loading system types" />}
        {status === 'error' && <Text style={styles.error}>{error}</Text>}
        {status === 'ready' &&
          systemTypes.map((type) => (
            <Text key={type.id} style={styles.item}>
              • {type.name}
            </Text>
          ))}
      </View>
    </PlaceholderScreen>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 12,
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: 16,
    gap: 4,
  },
  cardTitle: {
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  item: {
    color: colors.text,
  },
  error: {
    color: colors.danger,
  },
});
