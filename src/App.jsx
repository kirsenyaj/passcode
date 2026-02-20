import React, { useState } from 'react';
import './App.css';

function App() {
  // State Management
  const [pin, setPin] = useState('1234567890');
  const [input, setInput] = useState('');
  const [display, setDisplay] = useState('INPUT CODE');
  const [mode, setMode] = useState('NORMAL'); // Modes: NORMAL, PIN_VERIFY, PIN_NEW

  // Handle Number Clicks
  const handleNumber = (num) => {
    const newInput = input + num;
    setInput(newInput);
    setDisplay(newInput);
  };

  // Handle ENTER Logic
  const handleEnter = () => {
    if (mode === 'NORMAL') {
      if (input === pin) {
        setDisplay('OPEN');
      } else {
        setDisplay('LOCKED');
      }
      setInput('');
    } 
    
    else if (mode === 'PIN_VERIFY') {
      if (input === pin) {
        setDisplay('ENTER NEW CODE');
        setMode('PIN_NEW');
      } else {
        setDisplay('INVALID CODE');
      }
      setInput('');
    } 
    
    else if (mode === 'PIN_NEW') {
      if (input.length >= 8) {
        setPin(input);
        setDisplay('CHANGE CODE SUCCESSFUL');
        setMode('NORMAL');
      } else {
        setDisplay('CODE SHOULD BE 8 DIGITS');
      }
      setInput('');
    }
  };

  // System Controls
  const handleReset = () => {
    setInput('');
    setDisplay('INPUT CODE');
    setMode('NORMAL');
  };

  const handlePinMode = () => {
    setMode('PIN_VERIFY');
    setDisplay('ENTER CURRENT CODE');
    setInput('');
  };

  return (
    <div className="locker-container">
      <div className="screen">{display}</div>
      
      <div className="keypad">
        {/* Row 1 */}
        <button onClick={() => handleNumber('1')}>1</button>
        <button onClick={() => handleNumber('2')}>2</button>
        <button onClick={() => handleNumber('3')}>3</button>
        
        {/* Row 2 */}
        <button onClick={() => handleNumber('4')}>4</button>
        <button onClick={() => handleNumber('5')}>5</button>
        <button onClick={() => handleNumber('6')}>6</button>
        
        {/* Row 3 */}
        <button onClick={() => handleNumber('7')}>7</button>
        <button onClick={() => handleNumber('8')}>8</button>
        <button onClick={() => handleNumber('9')}>9</button>
        
        {/* Row 4 */}
        <button className="btn-func" onClick={handlePinMode}>PIN</button>
        <button onClick={() => handleNumber('0')}>0</button>
        <button className="btn-enter" onClick={handleEnter}>ENTER</button>
        
        {/* Row 5 */}
        <button className="btn-reset" onClick={handleReset}>RESET</button>
        <button className="btn-info" onClick={() => setDisplay('KIRSEN YAJ VILLANUEVA')}>NAME</button>
        <button className="btn-info" onClick={() => setDisplay('C-PEITEL3')}>SUBJ</button>
      </div>
    </div>
  );
}

export default App;