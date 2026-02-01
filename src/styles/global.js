// src/styles/global.js
import { StyleSheet } from 'react-native';
import { theme } from './theme';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  screenContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    ...theme.shadows.md,
  },
  textPrimary: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    fontWeight: theme.typography.body.fontWeight,
  },
  textSecondary: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    fontWeight: theme.typography.body.fontWeight,
  },
  textTitle: {
    fontSize: theme.typography.h2.fontSize,
    color: theme.colors.text.primary,
    fontWeight: theme.typography.h2.fontWeight,
  },
  textSubtitle: {
    fontSize: theme.typography.h3.fontSize,
    color: theme.colors.text.primary,
    fontWeight: theme.typography.h3.fontWeight,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  }
});