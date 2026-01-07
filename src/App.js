
import React, { useState } from 'react';
import './App.css';


function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="App" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '24px', color: '#3730a3' }}>{count}</div>
      <div>
        <button className="counter-btn" onClick={() => setCount(count - 1)}>-</button>
        <button className="counter-btn" onClick={() => setCount(count + 1)}>+</button>
      </div>
    </div>
  );
}

export default App;
