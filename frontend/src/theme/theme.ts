import { adaptNavigationTheme, MD3LightTheme } from 'react-native-paper';
import { DefaultTheme as NavigationDefaultTheme } from '@react-navigation/native';

export const babyBlue = '#89CFF0';

export const paperTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: babyBlue,
    primaryContainer: '#D6EEFA',
    secondary: '#4D9BC7',
    secondaryContainer: '#C7E7F7',
    background: '#F8FBFD',
    surface: '#FFFFFF',
    surfaceVariant: '#E6F1F7',
  },
};

const { LightTheme } = adaptNavigationTheme({
  reactNavigationLight: NavigationDefaultTheme,
});

export const navigationTheme = {
  ...LightTheme,
  colors: {
    ...LightTheme.colors,
    primary: babyBlue,
    background: paperTheme.colors.background,
    card: paperTheme.colors.surface,
    text: '#1B1B1F',
    border: '#D2DCE4',
    notification: babyBlue,
  },
};
