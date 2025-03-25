import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';

const Header = ({ screen, eggCount, level, togglePause}) => {
  const navigation = useNavigation();
  const fonts = useFont();

  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        {screen === 'home' ?
        <TouchableOpacity style={styles.settingButton} onPress={() => togglePause()}>
          <Image 
            source={require('../../assets/header/setting.png')}
            style={styles.settingIcon}
          />
        </TouchableOpacity>
        :
        <TouchableOpacity style={styles.settingButton} onPress={() => togglePause()}>
          <View style={styles.gameWrapper}>
            <Image 
              source={require('../../assets/header/pause.png')}
              style={styles.pausedIcon}
            />
            <View style={styles.wrapperLevel}>
              <Text style={styles.level}>lv{level}</Text>
            </View>
            
            <View style={styles.eggWrapper}>
              <Image 
              source={require('../../assets/header/egg.png')}
              style={styles.eggIcon}
            />
            <Text  style={styles.eggCount}>{eggCount}</Text>
            </View>
            
          </View>
        </TouchableOpacity>
        }
        
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
    // paddingHorizontal: 20,
    marginTop: 40,
    zIndex: 999,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gameWrapper: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  settingIcon: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  wrapperLevel: {
    position: 'absolute',
    left: '45%'
  },
  level: {
    color: '#fff',
    fontSize: 32,
  },
  pausedIcon: {

  },
  eggWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#323A4D',
    width: 120,
    paddingHorizontal: 20,
    borderRadius: 80,
  },
  eggIcon: {
    position: 'absolute',
    left: 0,
  },
  eggCount: {
    color: '#fff',
    fontSize: 24,
  },
});

export default Header;