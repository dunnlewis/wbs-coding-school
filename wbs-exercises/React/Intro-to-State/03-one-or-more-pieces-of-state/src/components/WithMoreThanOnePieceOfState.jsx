import { useState } from 'react';

/* -----------------------------------------
 * Demonstrates multiple pieces of state in one component
 * ---------------------------------------*/
const WithMoreThanOnePieceOfState = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('hello');

  return (
    <div className="bg-white p-4 rounded shadow text-center space-y-2">
      <p className="text-lg font-medium">
        Count: <span className="text-yellow-700">{count}</span>
      </p>
      <p className="text-sm text-gray-600">Message: "{message}"</p>
      <div className="space-x-2">
        <button
          onClick={() => setCount((c) => c + 1)}
          className="px-3 py-1 bg-yellow-600 text-white rounded hover:bg-yellow-700"
        >
          Increase
        </button>
        <button
          onClick={() => setMessage('world')}
          className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
        >
          Change Message
        </button>
      </div>
    </div>
  );
};

export default WithMoreThanOnePieceOfState;
