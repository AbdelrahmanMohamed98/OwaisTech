import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { theme } from '../../lib/theme';

export interface LoadingProps {
  size?: 'small' | 'large';
  fullScreen?: boolean;
}

export function Loading({ size = 'large', fullScreen = false }: LoadingProps) {
  const containerStyle = fullScreen ? styles.fullScreenContainer : styles.container;

  return (
    <View style={containerStyle}>
      <ActivityIndicator size={size} color={theme.colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
});
