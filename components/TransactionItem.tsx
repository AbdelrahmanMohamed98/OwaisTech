import { StyleSheet, View } from "react-native";
import { theme } from "../lib/theme";
import { formatCurrency } from "../lib/utils/currency";
import { formatDate } from "../lib/utils/date";
import type { Transaction } from "../types";
import { Text } from "./Text";

export interface TransactionItemProps {
  transaction: Transaction;
}

export function TransactionItem({ transaction }: TransactionItemProps) {
  const isDeposit = transaction.type === "DEPOSIT";
  const amountColor = isDeposit ? theme.colors.success : theme.colors.error;

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <View style={styles.headerRow}>
          <Text body style={[styles.type, styles.typeBold]}>
            {transaction.type}
          </Text>
          <Text body style={[styles.amount, { color: amountColor }]}>
            {isDeposit ? "+" : "-"}
            {formatCurrency(transaction.amount)}
          </Text>
        </View>
        <Text caption style={styles.date}>
          {formatDate(transaction.date)}
        </Text>
        <View style={styles.detailsRow}>
          <Text caption style={styles.id}>
            Reference Number: {transaction.id.slice(-8)}
          </Text>
          <Text caption style={styles.status}>
            Completed
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  leftSection: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.xs,
  },
  type: {
    fontWeight: "600",
  },
  typeBold: {
    fontWeight: "700",
  },
  date: {
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: theme.spacing.xs,
  },
  id: {
    color: theme.colors.textSecondary,
    fontSize: 12,
  },
  status: {
    color: theme.colors.success,
    fontSize: 12,
    fontWeight: "600",
  },
  amount: {
    fontWeight: "700",
    fontSize: 16,
  },
});
