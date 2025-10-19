import '@testing-library/jest-native/extend-expect';
import { render, RenderOptions } from '@testing-library/react-native';
import React, { ReactElement } from 'react';
import { ThemeProvider } from 'styled-components/native';
import { theme } from './src/theme/theme';

/**
 * ✅ Mocka contextos para evitar erro "Element type is invalid"
 */
jest.mock('./src/context/cards', () => ({
  CardsProvider: ({ children }: any) => <>{children}</>,
  useCards: () => ({ loading: false }),
}));

jest.mock('./src/context/index', () => ({
  AppProvider: ({ children }: any) => <>{children}</>,
}));

jest.mock('@expo/vector-icons', () => ({
  Feather: 'Feather',
}));

/**
 * 🔇 Suprime warnings chatos
 */
const originalError = console.error;
console.error = (...args) => {
  const message = args?.[0];
  if (typeof message === 'string' && message.includes('not wrapped in act')) return;
  return originalError(...args);
};

/**
 * 🌈 Helper global renderWithTheme
 */
global.renderWithTheme = (ui: ReactElement, options?: RenderOptions) =>
  render(ui, {
    wrapper: ({ children }) => (
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    ),
    ...options,
  });

declare global {
  var renderWithTheme: (
    ui: ReactElement,
    options?: RenderOptions
  ) => ReturnType<typeof render>;
}