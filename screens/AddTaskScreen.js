import { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import useStyles from '../constants/styles';
import useTasks from '../hooks/useTasks';
import { scheduleNotification } from '../utils/notifications';

export default function AddTaskScreen({ navigation }) {
  const styles = useStyles();
  const { addTask } = useTasks();

  const [title, setTitle] = useState('');
  const [due, setDue] = useState('');
  const [desc, setDesc] = useState('');

  const handleSave = async () => {
    if (!title || !due) {
      Alert.alert("Missing Fields", "Title and Due Date are required.");
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title,
      due,
      desc,
      completed: false
    };

    await addTask(newTask);

    try {
      await scheduleNotification(newTask);
  }   catch (e) {
      console.log("Notification error:", e);
}

  navigation.goBack(); 

  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>ADD TASK</Text>

      <Text style={styles.inputLabel}>Task Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter new task title"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.inputLabel}>Due Date (YYYY-MM-DD)</Text>
      <TextInput
        style={styles.input}
        placeholder="2026-03-27"
        value={due}
        onChangeText={setDue}
      />

      <Text style={styles.inputLabel}>Description</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter description"
        value={desc}
        onChangeText={setDesc}
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>SAVE</Text>
      </TouchableOpacity>
    </View>
  );
}
