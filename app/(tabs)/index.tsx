import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { OpportunityCard } from "../../components/OpportunityCard";
import { BalanceSummary } from "../../components/shared/BalanceSummary";
import { Loading } from "../../components/shared/Loading";
import { Text } from "../../components/Text";
import { fetchInvestmentOpportunities } from "../../lib/api/mockApi";
import { theme } from "../../lib/theme";
import { homeStyles } from "../../styles/screens/tabs";
import type { InvestmentOpportunity } from "../../types";

export default function HomeScreen() {
  const router = useRouter();
  const [opportunities, setOpportunities] = useState<InvestmentOpportunity[]>(
    []
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const fetchedOpportunities = await fetchInvestmentOpportunities();
      setOpportunities(fetchedOpportunities);
    } catch (error) {
      Alert.alert("Error", "Failed to load data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpportunityPress = (opportunityId: string) => {
    router.push(`/opportunity/${opportunityId}`);
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={homeStyles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={homeStyles.header}>
          <Text header2 style={homeStyles.greeting}>
            Hello Abdelrahman
          </Text>
        </View>
        <BalanceSummary />

        <View style={homeStyles.section}>
          <Text header2 style={homeStyles.sectionTitle}>
            Investment Opportunities
          </Text>
          {opportunities.length === 0 ? (
            <View style={homeStyles.emptyContainer}>
              <Text body style={homeStyles.emptyText}>
                No investment opportunities available
              </Text>
            </View>
          ) : (
            opportunities.map((opportunity) => (
              <OpportunityCard
                key={opportunity.id}
                opportunity={opportunity}
                onPress={() => handleOpportunityPress(opportunity.id)}
              />
            ))
          )}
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
});
