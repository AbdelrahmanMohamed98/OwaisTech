import { StyleSheet, View } from "react-native";
import { theme } from "../../lib/theme";
import { formatCurrency } from "../../lib/utils/currency";
import { Text } from "../Text";

export interface BalanceCardProps {
  label: string;
  amount: number;
}

export function BalanceCard({ label, amount }: BalanceCardProps) {
  return (
    <View style={styles.container}>
      <Text caption style={styles.label}>
        {label}
      </Text>
      <Text header2 style={styles.amount}>
        {formatCurrency(amount)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.md,
    backgroundColor: "#F8FAFC",
    borderRadius: theme.borderRadius.md,
    minHeight: 90,
    justifyContent: "center",
  },
  label: {
    marginBottom: theme.spacing.sm,
    color: theme.colors.textSecondary,
  },
  amount: {
    color: theme.colors.text,
    fontWeight: "700",
  },
});
