import { useState } from 'react';

/* -----------------------------------------
 * Checkbox with boolean state
 * ---------------------------------------*/
const MyCheckbox = () => {
  const [liked, setLiked] = useState(true);

  function handleChange(e) {
    setLiked(e.target.checked);
  }

  return (
    <div className="p-4 bg-white rounded shadow space-y-2">
      <label className="flex items-center space-x-2">
        <input
          type="checkbox"
          checked={liked}
          onChange={handleChange}
          className="form-checkbox"
        />
        <span>I liked this</span>
      </label>
      <p className="text-sm text-gray-600">
        You {liked ? 'liked' : 'did not like'} this.
      </p>
    </div>
  );
};

export default MyCheckbox;
