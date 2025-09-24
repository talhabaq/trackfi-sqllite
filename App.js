import React, { useState } from 'react';
import RootNavigator from './src/navigation/RootNavigator';
import { ThemeProvider } from './src/theme/ThemeProvider';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <ThemeProvider>
      <RootNavigator isLoggedIn={isLoggedIn} />
    </ThemeProvider>
  );
}
