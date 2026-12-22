import PassingAnUpdater from './components/PassingAnUpdater.jsx';
import SettingValueDirectly from './components/SettingValueDirectly.jsx';

/* -----------------------------------------
 * Root
 * ---------------------------------------*/
const App = () => {
  return (
    <main className="min-h-screen bg-gray-50 p-8 font-sans space-y-8">
      <SettingValueDirectly />
      <PassingAnUpdater />
    </main>
  );
};

export default App;
