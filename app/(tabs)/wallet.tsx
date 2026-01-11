import { useAtom } from "jotai";
import { useEffect } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BalanceSummary } from "../../components/shared/BalanceSummary";
import { Loading } from "../../components/shared/Loading";
import { Text } from "../../components/Text";
import { TransactionItem } from "../../components/TransactionItem";
import { fetchTransactions, fetchWalletBalances } from "../../lib/api/mockApi";
import {
  transactionsAtom,
  walletBalancesAtom,
} from "../../lib/atoms/walletAtoms";
import { theme } from "../../lib/theme";
import { homeStyles, walletStyles } from "../../styles/screens/tabs";

export default function WalletScreen() {
  const [balances, setBalances] = useAtom(walletBalancesAtom);
  const [transactions, setTransactions] = useAtom(transactionsAtom);
  const isLoading = balances.available === 0 && transactions.length === 0;

  useEffect(() => {
    async function loadData() {
      const [balancesData, transactionsData] = await Promise.all([
        fetchWalletBalances(),
        fetchTransactions(),
      ]);
      setBalances(balancesData);
      setTransactions(transactionsData);
    }
    loadData();
  }, [setBalances, setTransactions]);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={homeStyles.header}>
          <Text header2 style={homeStyles.greeting}>
            Hello Abdelrahman
          </Text>
        </View>
        <BalanceSummary />
        <Text header1 style={walletStyles.sectionTitle}>
          Transaction History
        </Text>
        <View style={styles.transactionsList}>
          {transactions.map((transaction) => (
            <TransactionItem key={transaction.id} transaction={transaction} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: theme.spacing.md,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  transactionsList: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    overflow: "hidden",
  },
});
