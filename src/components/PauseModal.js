// PauseModal.js
import React, { useState, useEffect } from 'react';
import { Modal, Text, View, Image, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { useSound } from '../context/SoundProvider';
import { SafeAreaView } from 'react-native-safe-area-context';

const PauseModal = ({ showSettings, visible, navigation, togglePause, onRestart }) => {
  const [settings, setSettings] = useState(showSettings);
  const { isMusicOn, setIsMusicOn, } = useSound(); 
  const [isMusix, setIsMusic] = useState(isMusicOn);

  useEffect(() => {
    setSettings(showSettings);
  }, [showSettings, visible]);

  const handlePrivacyPolicy = () => {
    Linking.openURL('https://webrayz.buzz/chickenroadrush-policy');
  };

  const handleTermsOfUse = () => {
    Linking.openURL('https://webrayz.buzz/chickenroadrush-terms');
  };

const handlMusic = () => {
  setIsMusic(prev => !prev)
  setIsMusicOn(!isMusicOn)
};

  const bgImg = () => {
    if (settings) {
      return require('../../assets/pause/bgSetting.png')
    } 
    return require('../../assets/pause/bgPause.png')
  };

  const handlClose = () => {
      setSettings(showSettings);
      togglePause()
  };

  return (
     <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onRestart}
    >
    <SafeAreaView style={{ flex: 1 }}>
    <View style={styles.modalOverlay}>
      <TouchableOpacity style={styles.close} onPress={() => handlClose()}>
        <Image source={require('../../assets/pause/close.png')} />
      </TouchableOpacity>
      <Image
        source={bgImg()}
        style={styles.chickenModal}
      />
      {!settings ? 
      <View style={styles.wrapperButton}>
        <TouchableOpacity style={styles.restartButton} onPress={() => {
          togglePause()
          navigation.navigate('Home')
        } }>
          <Image
            style={{ width: 70, height: 70 }}
            source={require('../../assets/pause/home.png')}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.restartButton} onPress={() => setSettings(true)}>
          <Image
            style={{ width: 70, height: 70 }}
            source={require('../../assets/pause/setting.png')}
          />
        </TouchableOpacity>
      </View>
      :
      <View style={styles.wrapperSetting}>
        <View style={styles.wrapperMusic}>
          <Text style={styles.policyText}>Music</Text>
          <TouchableOpacity
            onPress={() => handlMusic()}>
              {isMusix ?
                <Image
                style={{ width: 96, height: 50 }}
                source={require('../../assets/pause/on.png')}
              />
                :
              <Image
                style={{ width: 96, height: 50 }}
                source={require('../../assets/pause/off.png')}
              />
              }
          
          </TouchableOpacity>
        </View>
          <TouchableOpacity
            onPress={handlePrivacyPolicy}>
            <Text style={styles.policyText}>Terms of Servise</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleTermsOfUse}>
            <Text style={styles.policyText}>Privacy policy</Text>
          </TouchableOpacity>
      </View>
      }
      
    </View>
    </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(22, 22, 22, 0.85)',
  },
  chickenModal: {
    resizeMode: 'contain',
  },
  wrapperButton: {
    width: '100%',
    position: 'absolute',
    bottom: 200,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  restartButton: {
    zIndex: 999,
  },
  close: {
    zIndex: 3000,
    position: 'absolute',
    top: 60,
    right: 30,
  },
  wrapperSetting: {
    width: '100%',
    position: 'absolute',
    top: 340,
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  wrapperMusic: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  policyText: {
    color: '#fff',
    fontSize: 24,
  },
});

export default PauseModal;