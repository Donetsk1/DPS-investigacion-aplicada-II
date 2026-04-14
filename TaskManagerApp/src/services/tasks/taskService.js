function formatTaskDate(date) {
  return date.toLocaleDateString('es-ES');
}

export const TASK_FILTERS = {
  ALL: 'all',
  PENDING: 'pending',
  COMPLETED: 'completed',
};

function createTaskId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function validateTaskText(taskText) {
  if (taskText.trim() === '') {
    return { isValid: false, errorCode: 'EMPTY_TASK' };
  }

  return { isValid: true, errorCode: null };
}

export function createTask(taskText, now = new Date()) {
  return {
    id: createTaskId(),
    text: taskText.trim(),
    completed: false,
    createdAt: formatTaskDate(now),
    createdAtISO: now.toISOString(),
  };
}

export function appendTask(tasks, taskText) {
  const validation = validateTaskText(taskText);

  if (!validation.isValid) {
    return { tasks, errorCode: validation.errorCode };
  }

  const nextTask = createTask(taskText);
  return { tasks: [...tasks, nextTask], errorCode: null };
}

export function removeTask(tasks, taskId) {
  return tasks.filter((task) => task.id !== taskId);
}

export function toggleTaskCompletion(tasks, taskId) {
  return tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }

    return {
      ...task,
      completed: !task.completed,
    };
  });
}

export function filterTasks(tasks, activeFilter) {
  if (activeFilter === TASK_FILTERS.PENDING) {
    return tasks.filter((task) => !task.completed);
  }

  if (activeFilter === TASK_FILTERS.COMPLETED) {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

export function getTaskStats(tasks) {
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  return {
    total: tasks.length,
    completed,
    pending,
  };
}

export function getTaskCountLabel(tasks) {
  const total = tasks.length;

  if (total === 0) {
    return 'No hay tareas';
  }

  return `${total} tarea${total > 1 ? 's' : ''}`;
}
