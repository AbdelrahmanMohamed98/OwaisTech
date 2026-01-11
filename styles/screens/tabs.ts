import { StyleSheet } from "react-native";
import { theme } from "../../lib/theme";

export const homeStyles = StyleSheet.create({
  header: {
    marginBottom: theme.spacing.md,
  },
  greeting: {
    color: theme.colors.white,
  },
  contentContainer: {
    padding: theme.spacing.md,
    paddingTop: theme.spacing.lg,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    marginBottom: theme.spacing.md,
    color: theme.colors.white,
  },
  emptyContainer: {
    padding: theme.spacing.xl,
    alignItems: "center",
  },
  emptyText: {
    color: theme.colors.white,
  },
});

export const walletStyles = StyleSheet.create({
  sectionTitle: {
    marginBottom: theme.spacing.md,
    color: theme.colors.white,
  },
});
