import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProgressContext = createContext();

export const ProgressProvider = ({ children }) => {
  const [level, setLevel] = useState(1);
  const [egg, setEgg] = useState(0);

  const saveProgress = async (level, eggs) => {
    try {
      await AsyncStorage.setItem('level', level.toString());
      await AsyncStorage.setItem('eggs', eggs.toString());
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  };

  const loadProgress = async () => {
    try {
      const savedLevel = await AsyncStorage.getItem('level');
      const savedEggs = await AsyncStorage.getItem('eggs');
      return {
        level: savedLevel ? parseInt(savedLevel) : 1, 
        eggs: savedEggs ? parseInt(savedEggs) : 0, 
      };
    } catch (error) {
      console.error('Error loading progress:', error);
      return { level: 1, eggs: 0 }; 
    }
  };

  useEffect(() => {
    const initializeProgress = async () => {
      const { level: loadedLevel, eggs: loadedEggs } = await loadProgress();
      setLevel(loadedLevel);
      setEgg(loadedEggs);
    };
    initializeProgress();
  }, []);

  useEffect(() => {
    saveProgress(level, egg);
  }, [level, egg]);

  return (
    <ProgressContext.Provider
      value={{
        level,
        setLevel,
        egg,
        setEgg,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => useContext(ProgressContext);