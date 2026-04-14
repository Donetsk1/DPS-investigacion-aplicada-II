import { useState } from 'react';
import {
    Alert,
    Button,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import {
    appendTask,
    filterTasks,
    getTaskCountLabel,
    getTaskStats,
    removeTask,
    TASK_FILTERS,
    toggleTaskCompletion,
} from '../services/tasks/taskService';

export default function HomeScreen() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const [activeFilter, setActiveFilter] = useState(TASK_FILTERS.ALL);

  const addTask = () => {
    const result = appendTask(tasks, task);

    if (result.errorCode === 'EMPTY_TASK') {
      Alert.alert('Error', 'La tarea no puede estar vacía');
      return;
    }

    setTasks(result.tasks);
    setTask('');
  };

  const markTask = (taskId) => {
    setTasks((currentTasks) => toggleTaskCompletion(currentTasks, taskId));
  };

  const deleteTask = (id) => {
    Alert.alert(
      'Eliminar tarea',
      '¿Estás seguro de que quieres eliminar esta tarea?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            setTasks((currentTasks) => removeTask(currentTasks, id));
          },
        },
      ]
    );
  };

  const taskCountLabel = getTaskCountLabel(tasks);
  const taskStats = getTaskStats(tasks);
  const visibleTasks = filterTasks(tasks, activeFilter);
  const isFilterEmpty = tasks.length > 0 && visibleTasks.length === 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Gestor de Tareas</Text>
        <Text style={styles.taskCount}>{taskCountLabel}</Text>
        <Text style={styles.taskStats}>
          Pendientes: {taskStats.pending} | Completadas: {taskStats.completed}
        </Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribe una tarea"
          placeholderTextColor="#999"
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <Button title="Agregar" onPress={addTask} />
      </View>

      <View style={styles.filtersRow}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            activeFilter === TASK_FILTERS.ALL ? styles.filterButtonActive : null,
          ]}
          onPress={() => setActiveFilter(TASK_FILTERS.ALL)}
        >
          <Text
            style={[
              styles.filterButtonText,
              activeFilter === TASK_FILTERS.ALL ? styles.filterButtonTextActive : null,
            ]}
          >
            Todas
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.filterButton,
            activeFilter === TASK_FILTERS.PENDING ? styles.filterButtonActive : null,
          ]}
          onPress={() => setActiveFilter(TASK_FILTERS.PENDING)}
        >
          <Text
            style={[
              styles.filterButtonText,
              activeFilter === TASK_FILTERS.PENDING ? styles.filterButtonTextActive : null,
            ]}
          >
            Pendientes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.filterButton,
            activeFilter === TASK_FILTERS.COMPLETED ? styles.filterButtonActive : null,
          ]}
          onPress={() => setActiveFilter(TASK_FILTERS.COMPLETED)}
        >
          <Text
            style={[
              styles.filterButtonText,
              activeFilter === TASK_FILTERS.COMPLETED ? styles.filterButtonTextActive : null,
            ]}
          >
            Completadas
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={visibleTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <View style={styles.taskInfo}>
              <Text style={[styles.taskText, item.completed ? styles.taskTextCompleted : null]}>
                {item.text}
              </Text>
              <Text style={styles.taskStatus}>
                {item.completed ? 'Completada' : 'Pendiente'}
              </Text>
              <Text style={styles.taskDate}>{item.createdAt}</Text>
            </View>
            <TouchableOpacity
              style={[styles.markButton, item.completed ? styles.reopenButton : styles.completeButton]}
              onPress={() => markTask(item.id)}
            >
              <Text style={styles.markButtonText}>
                {item.completed ? 'Reabrir' : 'Completar'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => deleteTask(item.id)}
            >
              <Text style={styles.deleteButtonText}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {isFilterEmpty ? 'No hay tareas en este filtro' : 'No hay tareas pendientes'}
            </Text>
            <Text style={styles.emptySubtext}>
              {isFilterEmpty
                ? 'Cambia de filtro para ver otras tareas'
                : 'Agrega una nueva tarea para comenzar'}
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  header: {
    marginBottom: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  taskCount: {
    fontSize: 14,
    color: '#666',
  },
  taskStats: {
    marginTop: 4,
    fontSize: 12,
    color: '#666',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  filtersRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d0d0d0',
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  filterButtonActive: {
    borderColor: '#007bff',
    backgroundColor: '#eaf3ff',
  },
  filterButtonText: {
    fontSize: 13,
    color: '#444',
    fontWeight: '600',
  },
  filterButtonTextActive: {
    color: '#005ecb',
  },
  listContent: {
    paddingBottom: 20,
  },
  taskItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  taskInfo: {
    flex: 1,
  },
  taskText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
  taskTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  taskStatus: {
    fontSize: 12,
    fontWeight: '700',
    color: '#666',
    marginBottom: 2,
  },
  taskDate: {
    fontSize: 12,
    color: '#999',
  },
  markButton: {
    marginLeft: 8,
    minWidth: 92,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
  },
  completeButton: {
    backgroundColor: '#007bff',
  },
  reopenButton: {
    backgroundColor: '#6c757d',
  },
  markButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  deleteButton: {
    marginLeft: 8,
    minWidth: 84,
    backgroundColor: '#ff4444',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
});
