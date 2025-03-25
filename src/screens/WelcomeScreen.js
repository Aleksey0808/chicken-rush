import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
const { width, height } = Dimensions.get('window');
import { useFont } from '../context/FontContext';
import globalStyles from '../utils/styles';
import { SafeAreaView } from 'react-native-safe-area-context';

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const [step, setStep] = useState(0);
  console.log(step)

  const stepsData = [
    {
      title: 'Save the chicken or eat it!',
      image: require('../../assets/elements/60.png'),
    },
    {
      text1: 'Wait… Don’t press! (Or you lose!)',
      text2: 'Catch the egg! 🥚 (Tap now to get a bonus!)',
      text3: 'Save the chicken! (Tap fast or it burns!)',
      image: require('../../assets/elements/602.png'),
      image1: require('../../assets/elements/eggTop.png'),
    }
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

  return (
      <ImageBackground source={require('../../assets/bg/welcome.png')} style={styles.contentContainer}>
        {/* <SafeAreaView style={{ flex: 1 }}>
        <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}> */}
          <View style={styles.wrapper}>
          <Text style={[styles.text, { position: 'absolute', left: 0, top: 70, fontFamily: fonts.regular }]}>
              {stepsData[step].text1}
            </Text>
            <Text style={[styles.text, { position: 'absolute', right: 0, top: 60, fontFamily: fonts.regular }]}>
              {stepsData[step].text2}
            </Text>
          <Image source={stepsData[step].image} style={styles.welcomeImage} />
            <Text style={[styles.title, { fontFamily: fonts.medium }]}>
              {stepsData[step].title}
            </Text>
            <Text style={[styles.text, { position: 'absolute', bottom: 0, fontFamily: fonts.regular }]}>
              {stepsData[step].text3}
            </Text>
            <Image source={stepsData[step].image1} style={styles.egg} />
          </View>
         
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            {step >= 1 ? 
            <Image source={require('../../assets/elements/buttonPlay.png')} /> : 
            <Image source={require('../../assets/elements/buttonNext.png')} />}
          </TouchableOpacity>
          {/* </ScrollView>
        </SafeAreaView> */}
        
      </ImageBackground>
    
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    alignItems: 'center',
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    // paddingHorizontal: width * 0.04,
    // paddingBottom: 20, 
  },
  welcomeImage: {
    marginTop: 100,
    resizeMode: 'contain',
  },
  egg: {
    position: 'absolute',
    top: 80,
    right: 0,
  },
  wrapper: {
    width: '100%',
    backgroundColor: 'rgba(14, 13, 13, 0.7)',
    alignItems: 'center',
    borderBottomLeftRadius: 48,
    borderBottomRightRadius: 48,
    paddingVertical: 40,
  },
  title: {
    fontSize: 33,
    color: '#fff', 
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: '#171824',
    textShadowOffset: { width: 5, height: 5 },
    textShadowRadius: 2,
    marginHorizontal: 20,
  },
  text: {
    fontSize: 20,
    color: '#fff', 
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: '#171824',
    textShadowOffset: { width: 5, height: 5 },
    textShadowRadius: 2,
    width: 200,
  },
  nextButton: {
    backgroundColor: '#FF015F',
    width: width * 0.25,
    height: width * 0.10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: width * 0.075,
    marginTop: 'auto',
    marginBottom: 40,
  },
});