import { useState, useCallback } from 'react';
import IncrementButton from './components/IncrementButton';

function App() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow text-center">
        <h1 className="text-3xl font-bold mb-4">Counter App</h1>
        <p className="text-xl mb-4">Count: <span className="font-semibold">{count}</span></p>
        <IncrementButton onIncrement={increment} />
      </div>
    </main>
  );
}

export default App;
