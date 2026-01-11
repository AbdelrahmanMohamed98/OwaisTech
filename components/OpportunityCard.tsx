import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { formatCurrency, formatPercentage } from '../lib/utils/currency';
import { theme } from '../lib/theme';
import type { InvestmentOpportunity } from '../types';

export interface OpportunityCardProps {
  opportunity: InvestmentOpportunity;
  onPress: () => void;
}

export function OpportunityCard({ opportunity, onPress }: OpportunityCardProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <Text header3 style={styles.name}>
        {opportunity.name}
      </Text>
      <View style={styles.meta}>
        <Text body>
          {formatPercentage(opportunity.expectedReturn)} • {opportunity.duration} months • Min{' '}
          {formatCurrency(opportunity.minimumInvestment)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  name: {
    marginBottom: theme.spacing.sm,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
