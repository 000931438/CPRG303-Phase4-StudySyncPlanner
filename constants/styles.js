import { useContext } from 'react';
import { StyleSheet } from 'react-native';
import ThemeContext from '../ThemeContext';

export default function useStyles() {
  const { colors: theme } = useContext(ThemeContext);

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      padding: 20,
    },

    header: {
      fontSize: 24,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 20,
    },

    subtitle: {
      fontSize: 16,
      color: theme.subtitle,
      marginBottom: 20,
    },

    card: {
      backgroundColor: theme.card,
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.border,
      marginBottom: 12,
    },

    title: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.text,
    },

    inputLabel: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.text,
      marginTop: 10,
    },

    input: {
      backgroundColor: theme.card,
      color: theme.text,
      padding: 14,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.border,
      marginVertical: 10,
      fontSize: 16,
    },

    button: {
      backgroundColor: theme.primary,
      paddingVertical: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 20,
    },

    buttonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },

    floatingButton: {
      position: 'absolute',
      right: 20,
      bottom: 20,
      backgroundColor: theme.primary,
      width: 60,
      height: 60,
      borderRadius: 30,
      justifyContent: 'center',
      alignItems: 'center',
    },

    floatingText: {
      color: '#FFFFFF',
      fontSize: 32,
      marginTop: -4,
    },

    settingsItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 18,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },
  });
}
