import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';

export default function Controls({ isActive, onToggle, onReset }) {
  return (
    <View style={styles.controls}>
      <TouchableOpacity 
        style={[styles.button, isActive ? styles.pauseButton : styles.startButton]} 
        onPress={onToggle}
      >
        <Text style={styles.buttonText}>{isActive ? 'Пауза' : 'Старт'}</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={onReset}>
        <Text style={styles.resetText}>Скинути</Text>
      </TouchableOpacity>
    </View>
  );
}

Controls.propTypes = {
  isActive: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  controls: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 40,
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  startButton: {
    backgroundColor: '#3b82f6',
  },
  pauseButton: {
    backgroundColor: '#f59e0b',
  },
  resetButton: {
    backgroundColor: '#e5e7eb',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resetText: {
    color: '#4b5563',
    fontSize: 18,
    fontWeight: 'bold',
  },
});