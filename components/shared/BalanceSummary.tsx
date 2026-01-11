import { useAtomValue } from "jotai";
import { StyleSheet, View } from "react-native";
import {
  totalBalanceAtom,
  walletBalancesAtom,
} from "../../lib/atoms/walletAtoms";
import { theme } from "../../lib/theme";
import { formatCurrency } from "../../lib/utils/currency";
import { Text } from "../Text";
import { BalanceCard } from "./BalanceCard";

export function BalanceSummary() {
  const balances = useAtomValue(walletBalancesAtom);
  const total = useAtomValue(totalBalanceAtom);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <BalanceCard label="Available Balance" amount={balances.available} />
        <BalanceCard label="Invested Balance" amount={balances.invested} />
      </View>
      <View style={styles.totalContainer}>
        <Text caption style={styles.totalLabel}>
          Total Balance
        </Text>
        <Text header2 style={styles.totalAmount}>
          {formatCurrency(total)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  totalContainer: {
    paddingTop: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    alignItems: "center",
  },
  totalLabel: {
    marginBottom: theme.spacing.xs,
    color: theme.colors.textSecondary,
  },
  totalAmount: {
    color: theme.colors.text,
  },
});
