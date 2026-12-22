import { useState } from 'react';

/* -----------------------------------------
 * Text input with live preview
 * ---------------------------------------*/
const MyInput = () => {
  const [text, setText] = useState('');

  function handleChange(e) {
    setText(e.target.value);
  }

  return (
    <div className="p-4 bg-white rounded shadow space-y-2">
      <input
        value={text}
        onChange={handleChange}
        className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-600"
      />
      <p className="text-sm text-gray-600">
        {text ? `You typed: ${text}` : 'Type something!'}
      </p>
      <button
        onClick={() => setText('')}
        className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 text-sm"
      >
        Reset
      </button>
    </div>
  );
};

export default MyInput;
