import { ReactElement } from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { render } from '@testing-library/react-native';

import { ThemeProvider } from 'styled-components/native';
import { theme } from '../theme/theme';
import { AppProvider } from '../context';


export function renderWithTheme(ui: ReactElement) {
  return render(
    <ThemeProvider theme={theme}>
      <NavigationContainer theme={DefaultTheme}>
        <AppProvider>
          {ui}
        </AppProvider>
      </NavigationContainer>
    </ThemeProvider>
  );
}