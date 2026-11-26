import { StyleSheet, View, Text, TextInput } from 'react-native';
import PropTypes from 'prop-types';

export default function Settings({ workTime, breakTime, onWorkChange, onBreakChange }) {
  return (
    <View style={styles.card}>
      <View style={styles.inputRow}>
        <Text style={styles.label}>Робота (хв):</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={workTime}
          onChangeText={onWorkChange}
          maxLength={3}
        />
      </View>
      <View style={styles.divider} />
      <View style={styles.inputRow}>
        <Text style={styles.label}>Перерва (хв):</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={breakTime}
          onChangeText={onBreakChange}
          maxLength={3}
        />
      </View>
    </View>
  );
}

Settings.propTypes = {
  workTime: PropTypes.string.isRequired,
  breakTime: PropTypes.string.isRequired,
  onWorkChange: PropTypes.func.isRequired,
  onBreakChange: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  card: {
    width: '85%',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginVertical: 5,
  },
  label: {
    fontSize: 18,
    color: '#374151',
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingVertical: 8,
    paddingHorizontal: 15,
    width: 80,
    textAlign: 'center',
    borderRadius: 12,
    fontSize: 18,
    color: '#1f2937',
    fontWeight: 'bold',
  },
});