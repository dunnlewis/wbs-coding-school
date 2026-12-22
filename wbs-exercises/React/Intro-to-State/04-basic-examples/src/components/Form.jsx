import { useState } from 'react';

/* -----------------------------------------
 * Two inputs using separate pieces of state
 * ---------------------------------------*/
const Form = () => {
  const [name, setName] = useState('Anoj');
  const [age, setAge] = useState(42);

  return (
    <div className="p-4 bg-white rounded shadow space-y-3">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-600"
      />
      <button
        onClick={() => setAge(age + 1)}
        className="px-3 py-1 bg-yellow-600 text-white rounded hover:bg-yellow-700"
      >
        Increment age
      </button>
      <p className="text-sm text-gray-700">
        Hello, {name}. You are {age}.
      </p>
    </div>
  );
};

export default Form;
