import { useLocalSearchParams, useRouter } from "expo-router";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Button } from "../../components/Button";
import { Text } from "../../components/Text";
import { Loading } from "../../components/shared/Loading";
import { fetchInvestmentOpportunities } from "../../lib/api/mockApi";
import {
  transactionsAtom,
  walletBalancesAtom,
} from "../../lib/atoms/walletAtoms";
import { theme } from "../../lib/theme";
import { formatCurrency, formatPercentage } from "../../lib/utils/currency";
import { opportunityDetailsStyles } from "../../styles/screens/opportunity";
import type { InvestmentOpportunity, Transaction } from "../../types";

export default function OpportunityDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const id = typeof params.id === "string" ? params.id : params.id?.[0];
  const [balances, setBalances] = useAtom(walletBalancesAtom);
  const [transactions, setTransactions] = useAtom(transactionsAtom);
  const [opportunity, setOpportunity] = useState<InvestmentOpportunity | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [investing, setInvesting] = useState(false);
  const [investmentAmount, setInvestmentAmount] = useState(0);

  useEffect(() => {
    loadOpportunity();
  }, [id]);

  useEffect(() => {
    if (opportunity) {
      setInvestmentAmount(opportunity.minimumInvestment);
    }
  }, [opportunity]);

  const loadOpportunity = async () => {
    try {
      setLoading(true);
      const opportunities = await fetchInvestmentOpportunities();
      const found = opportunities.find((opp) => opp.id === id);
      if (found) {
        setOpportunity(found);
      } else {
        Alert.alert("Error", "Opportunity not found", [
          { text: "OK", onPress: () => router.back() },
        ]);
      }
    } catch (error) {
      Alert.alert(
        "Error",
        "Failed to load opportunity details. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const getIncrementAmount = (currentAmount: number): number => {
    if (currentAmount < 1000) return 100;
    if (currentAmount < 5000) return 500;
    if (currentAmount < 10000) return 1000;
    return 5000;
  };

  const handleIncrement = () => {
    if (!opportunity) return;
    const increment = getIncrementAmount(investmentAmount);
    const newAmount = investmentAmount + increment;
    const maxAmount = Math.min(
      balances.available,
      opportunity.minimumInvestment * 100
    ); // reasonable max
    setInvestmentAmount(Math.min(newAmount, maxAmount));
  };

  const handleDecrement = () => {
    if (!opportunity) return;
    const decrement = getIncrementAmount(
      investmentAmount - getIncrementAmount(investmentAmount)
    );
    const newAmount = investmentAmount - decrement;
    setInvestmentAmount(Math.max(newAmount, opportunity.minimumInvestment));
  };

  const handleInvest = async () => {
    if (!opportunity) return;

    if (investmentAmount < opportunity.minimumInvestment) {
      Alert.alert(
        "Error",
        `Minimum investment is ${formatCurrency(opportunity.minimumInvestment)}`
      );
      return;
    }

    if (investmentAmount > balances.available) {
      Alert.alert("Error", "Insufficient balance");
      return;
    }

    try {
      setInvesting(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Update balances
      setBalances({
        available: balances.available - investmentAmount,
        invested: balances.invested + investmentAmount,
      });

      // Add transaction
      const newTransaction: Transaction = {
        id: `txn_${Date.now()}`,
        type: "INVEST",
        amount: investmentAmount,
        date: new Date(),
      };
      setTransactions([newTransaction, ...transactions]);

      Alert.alert("Success", "Investment completed successfully", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert("Error", "Failed to process investment. Please try again.");
    } finally {
      setInvesting(false);
    }
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  if (!opportunity) {
    return null;
  }

  const canIncrement = investmentAmount < balances.available;
  const canDecrement = investmentAmount > opportunity.minimumInvestment;

  return (
    <ScrollView
      style={opportunityDetailsStyles.container}
      contentContainerStyle={opportunityDetailsStyles.contentContainer}
    >
      <View style={opportunityDetailsStyles.detailsCard}>
        <Text header1 style={opportunityDetailsStyles.name}>
          {opportunity.name}
        </Text>

        <View style={opportunityDetailsStyles.section}>
          <Text caption style={opportunityDetailsStyles.label}>
            Description
          </Text>
          <Text body style={opportunityDetailsStyles.value}>
            {opportunity.description}
          </Text>
        </View>

        <View style={opportunityDetailsStyles.row}>
          <View style={opportunityDetailsStyles.infoItem}>
            <Text caption style={opportunityDetailsStyles.label}>
              Expected Return
            </Text>
            <Text header3 style={opportunityDetailsStyles.value}>
              {formatPercentage(opportunity.expectedReturn)}
            </Text>
          </View>

          <View style={opportunityDetailsStyles.infoItem}>
            <Text caption style={opportunityDetailsStyles.label}>
              Duration
            </Text>
            <Text header3 style={opportunityDetailsStyles.value}>
              {opportunity.duration} months
            </Text>
          </View>
        </View>

        <View style={opportunityDetailsStyles.section}>
          <Text caption style={opportunityDetailsStyles.label}>
            Minimum Investment
          </Text>
          <Text header3 style={opportunityDetailsStyles.value}>
            {formatCurrency(opportunity.minimumInvestment)}
          </Text>
        </View>
      </View>

      <View style={styles.investmentControls}>
        <Text caption style={styles.amountLabel}>
          Investment Amount
        </Text>
        <View style={styles.amountSelector}>
          <TouchableOpacity
            style={[
              styles.incrementButton,
              !canDecrement && styles.incrementButtonDisabled,
            ]}
            onPress={handleDecrement}
            disabled={!canDecrement}
          >
            <Text
              style={[
                styles.incrementButtonText,
                !canDecrement && styles.incrementButtonTextDisabled,
              ]}
            >
              −
            </Text>
          </TouchableOpacity>

          <View style={styles.amountDisplay}>
            <Text header2 style={styles.amountValue}>
              {formatCurrency(investmentAmount)}
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.incrementButton,
              !canIncrement && styles.incrementButtonDisabled,
            ]}
            onPress={handleIncrement}
            disabled={!canIncrement}
          >
            <Text
              style={[
                styles.incrementButtonText,
                !canIncrement && styles.incrementButtonTextDisabled,
              ]}
            >
              +
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <Button
        title={`Invest ${formatCurrency(investmentAmount)}`}
        onPress={handleInvest}
        loading={investing}
        disabled={
          balances.available < investmentAmount ||
          investmentAmount < opportunity.minimumInvestment
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  investmentControls: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  amountLabel: {
    marginBottom: theme.spacing.sm,
    color: theme.colors.textSecondary,
  },
  amountSelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  incrementButton: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  incrementButtonDisabled: {
    backgroundColor: theme.colors.disabled,
  },
  incrementButtonText: {
    fontSize: 24,
    fontWeight: "bold",
    color: theme.colors.white,
  },
  incrementButtonTextDisabled: {
    color: theme.colors.textSecondary,
  },
  amountDisplay: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: theme.spacing.md,
  },
  amountValue: {
    color: theme.colors.text,
  },
});
