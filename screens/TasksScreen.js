import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import TaskItem from '../components/TaskItem';
import useStyles from '../constants/styles';
import useTasks from '../hooks/useTasks';

export default function TasksScreen({ navigation }) {
  const styles = useStyles();
  const { tasks } = useTasks();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>StudySync Planner</Text>
      <Text style={styles.subtitle}>Today, March 27</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TaskItem task={item} />}
      />

      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('AddTask')}
      >
        <Text style={styles.floatingText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}
