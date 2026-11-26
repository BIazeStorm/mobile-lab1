import React, { useState, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { vibrate } from './utils';
import TimerDisplay from './components/TimerDisplay';
import Controls from './components/Controls';
import Settings from './components/Settings';

export default function App() {
  const [workTime, setWorkTime] = useState('25');
  const [breakTime, setBreakTime] = useState('5');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isWorkMode, setIsWorkMode] = useState(true);

  useEffect(() => {
    let interval = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      vibrate(); 

      if (isWorkMode) {
        setIsWorkMode(false);
        setTimeLeft((parseInt(breakTime) || 5) * 60);
      } else {
        setIsWorkMode(true);
        setTimeLeft((parseInt(workTime) || 25) * 60);
      }
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, isWorkMode, workTime, breakTime]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setIsWorkMode(true);
    setTimeLeft((parseInt(workTime) || 25) * 60);
  };

  const handleWorkChange = (val) => {
    setWorkTime(val);
    if (isWorkMode && !isActive) {
      setTimeLeft((parseInt(val) || 0) * 60);
    }
  };

  const handleBreakChange = (val) => {
    setBreakTime(val);
    if (!isWorkMode && !isActive) {
      setTimeLeft((parseInt(val) || 0) * 60);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: isWorkMode ? '#fef2f2' : '#ecfdf5' }]}>
      <TimerDisplay isWorkMode={isWorkMode} timeLeft={timeLeft} />
      
      <Controls 
        isActive={isActive} 
        onToggle={toggleTimer} 
        onReset={resetTimer} 
      />
      
      <Settings 
        workTime={workTime} 
        breakTime={breakTime} 
        onWorkChange={handleWorkChange} 
        onBreakChange={handleBreakChange} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});