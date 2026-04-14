import { View, Text, TextInput, Button, FlatList } from 'react-native';
import { useState } from 'react';

export default function HomeScreen() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task === '') return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask('');
  };

  const deleteTask = (index) => {
  const newTasks = tasks.filter((_, i) => i !== index);
  setTasks(newTasks);
};

const toggleTask = (index) => {
  const newTasks = [...tasks];
  newTasks[index].completed = !newTasks[index].completed;
  setTasks(newTasks);
};

  return (
    <View>
      <Text>Gestor de Tareas</Text>

      <TextInput
        placeholder="Escribe una tarea"
        value={task}
        onChangeText={setTask}
      />

      <Button title="Agregar tarea" onPress={addTask} />

      <FlatList
        data={tasks}
        keyExtractor={(item, index) => index.toString()}
      renderItem={({ item, index }) => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
    <Text>{item}</Text>
    <Button title="Eliminar" onPress={() => deleteTask(index)} />
  </View>
)}
      />
    </View>
  );
}