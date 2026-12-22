import { useState } from 'react';

/* -----------------------------------------
 * Demonstrates local, isolated state per component instance
 * ---------------------------------------*/
const ProofOfLocality = ({ label }) => {
  const [counter, setCounter] = useState(0);

  return (
    <div className="flex items-center space-x-2 bg-gray-100 p-3 rounded shadow">
      <button
        onClick={() => setCounter((prev) => prev - 1)}
        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
      >
        −
      </button>
      <span className="w-6 text-center font-semibold">{counter}</span>
      <button
        onClick={() => setCounter((prev) => prev + 1)}
        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
      >
        +
      </button>
      <div>{label}</div>
    </div>
  );
};

export default ProofOfLocality;
