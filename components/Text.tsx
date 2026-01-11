import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { theme } from '../lib/theme';

export interface TextProps extends Omit<RNTextProps, 'style'> {
  header1?: boolean;
  header2?: boolean;
  header3?: boolean;
  body?: boolean;
  caption?: boolean;
  style?: RNTextProps['style'];
}

export function Text({ header1, header2, header3, body, caption, style, ...props }: TextProps) {
  // Determine which variant is active (priority: header1 > header2 > header3 > body > caption)
  const variant = header1 ? 'header1' : header2 ? 'header2' : header3 ? 'header3' : body ? 'body' : caption ? 'caption' : 'body';

  return <RNText style={[styles[variant], style]} {...props} />;
}

const styles = StyleSheet.create({
  header1: {
    ...theme.typography.h1,
    color: theme.colors.text,
  },
  header2: {
    ...theme.typography.h2,
    color: theme.colors.text,
  },
  header3: {
    ...theme.typography.h3,
    color: theme.colors.text,
  },
  body: {
    ...theme.typography.body,
    color: theme.colors.text,
  },
  caption: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
});
