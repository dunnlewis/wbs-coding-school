import { useState } from 'react';
import ThemeBox from './components/ThemeBox.jsx';
import ThemedQuote from './components/ThemedQuote.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';

/* -----------------------------------------
 * Root component — theme shared down
 * ---------------------------------------*/
const App = () => {
  const [theme, setTheme] = useState('light');

  return (
    <main
      className={`min-h-screen p-8 font-sans transition-colors ${
        theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
      }`}
    >
      <div className="max-w-md mx-auto space-y-6">
        <h3
          className={`text-2xl font-bold text-center ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}
        >
          Shared State: Theme Toggle
        </h3>
        <ThemeToggle theme={theme} setTheme={setTheme} />
        <ThemeBox theme={theme} />
        <ThemedQuote theme={theme} />
      </div>
    </main>
  );
};

export default App;
