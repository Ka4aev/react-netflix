import { type FC, type PropsWithChildren } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { ThemeProvider } from '@/features/theme';
import { store } from '@/store';

/**
 * AppProviders component wraps all context providers for the application
 * Add new providers here to keep main.tsx clean
 */
export const AppProviders: FC<PropsWithChildren> = ({ children }) => {
  return (
      <ReduxProvider store={store}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </ReduxProvider>
  );
};

