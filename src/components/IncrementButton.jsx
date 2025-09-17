import React from 'react';

const IncrementButton = React.memo(({ onIncrement }) => {
  console.log("🔁 Button rendered");
  return (
    <button
      onClick={onIncrement}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
    >
      Increment
    </button>
  );
});

export default IncrementButton;
