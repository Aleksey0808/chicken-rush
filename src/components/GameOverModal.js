
import React from 'react';
import { View, Text, Image, TouchableOpacity, Modal, StyleSheet } from 'react-native';

const GameOverModal = ({ visible, onRestart, title, eggCount, isWin }) => {

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onRestart}
    >
      <View style={styles.modalOverlay}>
        <Text style={styles.modalTitle}>{title}</Text>
        {isWin ? (
          <Image
            source={require('../../assets/elements/chickenModal.png')}
            style={styles.modalImage}
          />
        ) : (
          <Image
            source={require('../../assets/elements/minusEgg.png')}
            style={styles.minusEgg}
          />
        )}

        {isWin ? (
          <Text style={styles.modalText}>Even faster, even tenser!</Text>
        ) : (
          <Image
            source={require('../../assets/elements/fried.png')}
            style={styles.modalFried}
          />
        )}

        <TouchableOpacity style={styles.restartButton} onPress={onRestart}>
          {!isWin ? (
            <Image source={require('../../assets/elements/again.png')} />
          ) : (
            <Image source={require('../../assets/elements/play.png')} />
          )}
        </TouchableOpacity>
      </View>

      <Image source={require('../../assets/elements/fire.png')} style={styles.fire} />
      {isWin && (
        <>
          <Image source={require('../../assets/elements/feather1.png')} style={styles.feather1} />
          <Image source={require('../../assets/elements/feather2.png')} style={styles.feather2} />
          <Image source={require('../../assets/elements/feather3.png')} style={styles.feather3} />
          <Image source={require('../../assets/elements/feather4.png')} style={styles.feather4} />
          <Image source={require('../../assets/elements/feather5.png')} style={styles.feather5} />
        </>
      )}
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(22, 22, 22, 0.85)',
  },
  modalImage: {
    resizeMode: 'contain',
  },
  minusEgg: {},
  modalTitle: {
    marginTop: 80,
    fontSize: 34,
    textAlign: 'center',
    color: '#fff',
  },
  modalText: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 10,
    color: '#fff',
  },
  modalFried: {},
  restartButton: {
    marginTop: 'auto',
    marginBottom: 100,
    zIndex: 999,
  },
  fire: {
    position: 'absolute',
    bottom: 0,
  },
  feather1: {
    position: 'absolute',
    top: 100,
    left: 0,
  },
  feather2: {
    position: 'absolute',
    top: 100,
    right: 0,
  },
  feather3: {
    position: 'absolute',
    top: 300,
    left: 0,
  },
  feather4: {
    position: 'absolute',
    bottom: 300,
    right: 0,
  },
  feather5: {
    position: 'absolute',
    bottom: 180,
    left: 0,
  },
});

export default GameOverModal;