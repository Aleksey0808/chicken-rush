import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Image,
  ImageBackground,
  Animated, 
  Easing,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, G, Line } from 'react-native-svg';
import Header from '../components/Header';
import GameOverModal from '../components/GameOverModal';
import PauseModal from '../components/PauseModal';
import { useProgress } from '../context/ProgressProvider';

const AnimatedG = Animated.createAnimatedComponent(G);

const getInitialTimer = (level) => {
  const timers = [60, 55, 50, 45, 40, 35]; 
  return timers[level - 1] || 60; 
};

const GameScreen = ({ navigation }) => {
  const { width, height } = useWindowDimensions();
  const rotateValue = useRef(new Animated.Value(0)).current;
  const { level, setLevel, egg: eggs, setEgg: setEgg } = useProgress();
  const [timer, setTimer] = useState(getInitialTimer(level));
  const [gameOver, setGameOver] = useState(false);
  const [goldenSpotActive, setGoldenSpotActive] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [pauseVisible, setPauseVisible] = useState(false);
  const [isWin, setIsWin] = useState(false);
  const [currentLevelEggs, setCurrentLevelEggs] = useState(0); 
  const [isPaused, setIsPaused] = useState(false);

  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  const speedLevel = () => {
    if (level === 1) {
      return 1000
    } else if (level === 2) {
      return 800
    } else if (level === 3) {
      return 600
    } else if (level === 4) {
      return 500
    } else if (level === 5) {
      return 400
    } else if (level === 6) {
      return 200
    } 
    return 1000;
  }

  const togglePause = () => {
    setIsPaused(prev => {
      console.log('isPaused after toggle:', !prev);
      return !prev
  });
    setPauseVisible((prev => !prev))
  };

  const initialTimerRef = useRef(getInitialTimer(level));

  const getWinningEggCount = (level) => {
    return level * 5; 
  };

  const getRangeDuration = (level) => {
    const durations = [10, 8, 6, 4, 3, 3]; 
    return durations[level - 1] || 10; 
  };
  
  const jumpValue = useRef(new Animated.Value(0)).current;

  const getTimerImage = () => {
    const initialTimer = initialTimerRef.current;
    const rangeDuration = getRangeDuration(level) * (initialTimer / 60); 
  
    const green1End = initialTimer;
    const green1Start = initialTimer - rangeDuration;
    const yellow1End = green1Start;
    const yellow1Start = green1Start - rangeDuration;
    const green2End = yellow1Start;
    const green2Start = yellow1Start - rangeDuration * 0.4; 
    const red1End = green2Start;
    const red1Start = green2Start - rangeDuration * 0.5;
    const yellow2End = red1Start;
    const yellow2Start = red1Start - rangeDuration;
    const red2End = yellow2Start;
    const red2Start = yellow2Start - rangeDuration * 0.3; 
    const red3End = red2Start * 0.5;
    const red3Start = 0;
  
    if (timer > green1Start && timer <= green1End) return require('../../assets/timer/green.png');
    if (timer > yellow1Start && timer <= yellow1End) return require('../../assets/timer/yellow.png');
    if (timer > green2Start && timer <= green2End) return require('../../assets/timer/green.png');
    if (timer > red1Start && timer <= red1End) return require('../../assets/timer/red.png');
    if (timer > yellow2Start && timer <= yellow2End) return require('../../assets/timer/yellow.png');
    if (timer > red2Start && timer <= red2End) return require('../../assets/timer/red.png');
    if (timer > red3Start && timer <= red3End) return require('../../assets/timer/red.png');
    return require('../../assets/timer/green.png');
  };

  const startPointerAnimation = () => {
    rotateValue.setValue(0);
    Animated.loop(
      Animated.timing(rotateValue, {
        toValue: 1,
        duration: 10000, 
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  };

  const startChickenJumpAnimation = () => {
    jumpValue.setValue(0);
    Animated.loop(
      Animated.sequence([
        Animated.timing(jumpValue, {
          toValue: -20, 
          duration: 300,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(jumpValue, {
          toValue: 0, 
          duration: 300,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  useEffect(() => {
    if (modalVisible || isPaused) {
      rotateValue.stopAnimation();
      jumpValue.stopAnimation();
    } else {
      if (!gameOver) {
        startPointerAnimation();
        startChickenJumpAnimation();
      }
    }
  }, [modalVisible, gameOver, isPaused]);

  useEffect(() => {
    initialTimerRef.current = getInitialTimer(level);
    setTimer(initialTimerRef.current);
  }, [level]);

  useEffect(() => {
    if (isPaused || gameOver || !isMounted.current) {
      console.log('Timer stopped: isPaused=', isPaused, 'gameOver=', gameOver);
      return;
    }
    console.log('Timer started: isPaused=', isPaused);
    const interval = setInterval(() => {
      if (!gameOver && !isPaused && isMounted.current) { 
        setTimer(prev => {
          const newTimer = prev - 1;
          if (newTimer <= 0) {
            setGameOver(true);
            setIsWin(false);
            if (isMounted.current) { 
              setModalVisible(true);
            }
            setGoldenSpotActive(false);
            rotateValue.stopAnimation();
            jumpValue.stopAnimation();
            return 0;
          }
  
          const initialTimer = initialTimerRef.current;
          const rangeDuration = getRangeDuration(level) * (initialTimer / 60);
          const green1Start = initialTimer - rangeDuration;
          const yellow1End = green1Start;
          const yellow1Start = yellow1End - rangeDuration;
          const green2Start = yellow1Start - rangeDuration * 0.4;
          const red1Start = green2Start - rangeDuration * 0.5;
          const yellow2End = red1Start;
          const yellow2Start = yellow2End - rangeDuration;
  
          if ((newTimer > yellow1Start && newTimer <= yellow1End) || (newTimer > yellow2Start && newTimer <= yellow2End)) {
            setGoldenSpotActive(true);
          } else {
            setGoldenSpotActive(false);
          }
  
          return newTimer;
        });
      }
    }, speedLevel());
  
    return () => {
      clearInterval(interval); 
      rotateValue.stopAnimation();
      jumpValue.stopAnimation();
    };
  }, [gameOver, isPaused, level]);

  const handleButtonPress = () => {
    if (gameOver || isPaused) return;
  
    const initialTimer = initialTimerRef.current;
    const rangeDuration = getRangeDuration(level) * (initialTimer / 60);
    const green1End = initialTimer;
    const green1Start = initialTimer - rangeDuration;
    const yellow1End = green1Start;
    const yellow1Start = green1Start - rangeDuration;
    const green2End = yellow1Start;
    const green2Start = yellow1Start - rangeDuration * 0.4;
    const red1End = green2Start;
    const red1Start = green2Start - rangeDuration * 0.5;
    const yellow2End = red1Start;
    const yellow2Start = red1Start - rangeDuration * 0.3;
    const red2End = yellow2Start;
    const red2Start = yellow2Start - rangeDuration * 0.5;
    const red3End = red2Start;
    const red3Start = 0;
  
    if ((timer > green1Start && timer <= green1End) || (timer > green2Start && timer <= green2End)) {
      setGameOver(true);
      setIsWin(false);
      setModalVisible(true);
      rotateValue.stopAnimation();
      jumpValue.stopAnimation();
    }
    else if (((timer > yellow1Start && timer <= yellow1End) || (timer > yellow2Start && timer <= yellow2End)) && goldenSpotActive) {
      setEgg(prev => prev + 1); 
      setCurrentLevelEggs(prev => {
        const newLevelEggs = prev + 1;
        if (newLevelEggs >= getWinningEggCount(level)) {
          setGameOver(true);
          setIsWin(true);
          setModalVisible(true);
          rotateValue.stopAnimation();
          jumpValue.stopAnimation();
        }
        return newLevelEggs;
      });
      setGoldenSpotActive(false);
    }
    else if ((timer > red1Start && timer <= red1End) || (timer > red2Start && timer <= red2End) || (timer > red3Start && timer <= red3End)) {
      setEgg(prev => prev + 1); 
      setCurrentLevelEggs(prev => {
        const newLevelEggs = prev + 1;
        if (newLevelEggs >= getWinningEggCount(level)) {
          setGameOver(true);
          setIsWin(true);
          setModalVisible(true);
          rotateValue.stopAnimation();
          jumpValue.stopAnimation();
        }
        return newLevelEggs;
      });
      setTimer(initialTimerRef.current);
      setGameOver(false);
      startPointerAnimation();
      startChickenJumpAnimation();
    }
  };

  const handleRestart = () => {
    setTimer(getInitialTimer(isWin ? level + 1 : 1)); 
    setTimer(getInitialTimer(isWin ? level + 1 : 1));
  if (!isWin) {
    setEgg(prev => Math.max(0, prev - 1)); 
  }
    setCurrentLevelEggs(0);
    setGameOver(false);
    setGoldenSpotActive(false);
    setModalVisible(false);
    setIsWin(false);
    setLevel(prev => (isWin ? (prev < 6 ? prev + 1 : 1) : 1)); 
    startPointerAnimation();
    startChickenJumpAnimation();
  };

  const rotatePointer = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const rotateColors = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['360deg', '0deg'],
  });

  const jumpAnimation = jumpValue.interpolate({
    inputRange: [-20, 0],
    outputRange: [-20, 0],
  });

  return (
    <ImageBackground 
      source={require('../../assets/bg/home.png')}
      style={{ flex: 1, padding: 20, alignItems: 'center' }}
    >
      <Header 
      togglePause={togglePause}
      level={level}
      eggCount={eggs}
      screen={'game'}/>
      <SafeAreaView style={styles.container}>
        {eggs > 0 && (
            <Image 
              source={require('../../assets/elements/eggTop.png')} 
              style={styles.eggImage}
            />
        )}

        <View style={styles.timerWrapper}>
          <Text style={styles.timerText}>{timer}</Text>
          <Image 
            source={getTimerImage()} 
            style={styles.back}
          />
          <Animated.View style={[styles.pointerContainer, { transform: [{ rotate: rotatePointer }] }]}>
            <Image 
              source={require('../../assets/timer/pointer.png')} 
              style={styles.back}
            />
          </Animated.View>
          <Animated.View style={[styles.pointerContainer, { transform: [{ rotate: rotateColors }] }]}>
            <Image 
              source={require('../../assets/timer/timer1.png')} 
              style={styles.back}
            />
          </Animated.View>
        </View>

            <Animated.Image 
              source={require('../../assets/elements/chickenGame.png')} 
              style={[styles.chicken, { transform: [{ translateY: jumpAnimation }] }]} 
            />
            <TouchableOpacity 
              style={styles.saveButton} 
              onPress={handleButtonPress}
              disabled={gameOver}
            >
              <Image 
                source={goldenSpotActive 
                  ? require('../../assets/elements/saveOn.png')
                  : require('../../assets/elements/saveOff.png')} 
                style={styles.start}
              />
            </TouchableOpacity>

        <GameOverModal
          visible={modalVisible}
          onRestart={handleRestart}
          title={
            isWin 
            ? 'Next level! ' 
            : 'Too slow? A crispy dinner is ready! 🍗🔥'
          }
          eggCount={eggs}
          isWin={isWin}
        />
       <PauseModal 
          showSettings={false}
          visible={pauseVisible}
          navigation={navigation}
          togglePause={togglePause}
          isPause={isPaused}
        />
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({  
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  chicken: {
    marginTop: 60,
  },
  timerWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerText: {
    position: 'absolute',
    fontSize: 43,
    color: '#fff',
    zIndex: 2000,
  },
  back: {
    position: 'absolute',
  },
  saveButton: {
    marginTop: 20,
  },
  gameOverText: {
    fontSize: 24,
    color: 'red',
    marginTop: 20,
    textAlign: 'center',
  },
  eggImage: {
    position: 'absolute',
    right: -20,
    top: 10,
    resizeMode: 'contain',
  },
  eggCountText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 4,
  },
  pointerContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    height: 100,
  },
});

export default GameScreen;