import ProofOfLocality from './components/ProofOfLocality.jsx';
import WithMoreThanOnePieceOfState from './components/WithMoreThanOnePieceOfState.jsx';

/* -----------------------------------------
 * Root component rendering everything
 * ---------------------------------------*/
const App = () => {
  return (
    <main className="p-8 font-sans space-y-8 bg-gray-50 min-h-screen">
      <section className="space-y-4">
        <h2 className="text-xl font-bold">
          You can have more than one piece of state in your components
        </h2>
        <WithMoreThanOnePieceOfState />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">
          Every instance of{' '}
          <code className="bg-gray-200 px-1 rounded">ProofOfLocality</code> has
          its own piece of state
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <ProofOfLocality label="First Instance" />
          <ProofOfLocality label="Second Instance" />
          <ProofOfLocality label="Third Instance" />
          <ProofOfLocality label="Fourth Instance" />
        </div>
      </section>
    </main>
  );
};

export default App;
