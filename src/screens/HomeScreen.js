import React, { useContext, useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
  ImageBackground,
  ScrollView
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header'
import PauseModal from '../components/PauseModal';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const fonts = useFont();
    const [settingVisible, setSettingVisible] = useState(false);

  const togglePause = () => {
    setSettingVisible((prev => !prev))
  };

  return (
    <ImageBackground 
      source={require('../../assets/bg/home.png')}
      style={{ flex: 1, }}
    >
      <Header 
      togglePause={togglePause}
      screen={'home'}/>
      <SafeAreaView style={styles.container}>
        
      <Image 
          source={require('../../assets/elements/talk.png')} 
          style={styles.talk}
        />
        <Image 
          source={require('../../assets/elements/chickenHome.png')} 
          style={styles.chicken}
        />
        <TouchableOpacity style={styles.startButton} onPress={() => navigation.navigate('Game')}>
          <Image 
            source={require('../../assets/elements/buttonStart.png')} 
            style={styles.start}
          />
        </TouchableOpacity>
        <Image 
          source={require('../../assets/elements/fire.png')} 
          style={styles.fire}
        />
      </SafeAreaView>
      <PauseModal 
          showSettings={true}
          visible={settingVisible}
          togglePause={togglePause}
          onRestart={() => {}}
        />
    </ImageBackground>
  );
};

const styles = StyleSheet.create({  
  container: {
    flex: 1,
    alignItems: 'center',
    // justifyContent: 'flex-end',
    width: '100%',
  },

  chicken: {
    position: 'absolute',
    bottom: 200,
    left: 0,
  },
  talk: {
    position: 'absolute',
    left: 0,
  },
  startButton: {
    position: 'absolute',
    bottom: 100,
    right: 10,
  },
  fire: {
    position: 'absolute',
    bottom: 0,
  },
});

export default HomeScreen;