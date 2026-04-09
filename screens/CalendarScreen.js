import { useContext, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import TaskItem from '../components/TaskItem';
import useStyles from '../constants/styles';
import useTasks from '../hooks/useTasks';
import ThemeContext from '../ThemeContext';

export default function CalendarScreen() {
  const styles = useStyles();
  const { colors: theme } = useContext(ThemeContext);
  const [selectedDate, setSelectedDate] = useState(null);
  const { tasks } = useTasks();

  const filteredTasks = tasks.filter(
    (task) => task.due === selectedDate
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Calendar</Text>

      <Calendar
        onDayPress={(day) => setSelectedDate(day.dateString)}
        markedDates={
          selectedDate
            ? {
                [selectedDate]: {
                  selected: true,
                  selectedColor: theme.primary
                }
              }
            : {}
        }
      />

      <Text style={styles.subtitle}>
        {selectedDate ? `Tasks for ${selectedDate}` : 'Select a date'}
      </Text>

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TaskItem task={item} />}
      />
    </View>
  );
}
