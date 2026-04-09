import { Ionicons } from '@expo/vector-icons';
import { useContext } from 'react';
import { Text, View } from 'react-native';
import useStyles from '../constants/styles';
import ThemeContext from '../ThemeContext';

export default function TaskItem({ task }) {
  const styles = useStyles();
  const { colors: theme } = useContext(ThemeContext);

  return (
    <View style={styles.card}>
      <Ionicons
        name={task.completed ? 'checkmark-circle' : 'ellipse-outline'}
        size={24}
        color={task.completed ? theme.primary : theme.subtitle}
      />

      <View style={{ marginLeft: 10 }}>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.subtitle}>Due: {task.due}</Text>
      </View>
    </View>
  );
}
