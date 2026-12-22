import Form from './components/Form.jsx';
import MyCheckbox from './components/MyCheckbox.jsx';
import MyInput from './components/MyInput.jsx';

/* -----------------------------------------
 * Root component
 * ---------------------------------------*/
const App = () => {
  return (
    <main className="min-h-screen bg-gray-50 p-8 font-sans space-y-8">
      <h2 className="text-2xl font-bold text-center">
        Basic State Examples in React
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        <MyInput />
        <MyCheckbox />
        <Form />
      </div>
    </main>
  );
};

export default App;
