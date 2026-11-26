import { StyleSheet, Text, View } from 'react-native';
import PropTypes from 'prop-types';

export default function TimerDisplay({ isWorkMode, timeLeft }) {
  const formatTime = () => {
    const mins = Math.floor(timeLeft / 60).toString().padStart(2, '0');
    const secs = (timeLeft % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const themeColor = isWorkMode ? '#ef4444' : '#10b981'; 

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: themeColor }]}>
        {isWorkMode ? 'Час працювати' : 'Час відпочити'}
      </Text>
      <Text style={[styles.timer, { color: themeColor }]}>{formatTime()}</Text>
    </View>
  );
}

TimerDisplay.propTypes = {
  isWorkMode: PropTypes.bool.isRequired,
  timeLeft: PropTypes.number.isRequired,
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  timer: {
    fontSize: 96,
    fontWeight: '800',
    marginBottom: 30,
    fontVariant: ['tabular-nums'],
  },
});