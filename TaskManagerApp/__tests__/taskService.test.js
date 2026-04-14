import {
    appendTask,
    createTask,
    filterTasks,
    getTaskStats,
    TASK_FILTERS,
    toggleTaskCompletion,
} from '../src/services/tasks/taskService';

describe('taskService - logica avanzada de tareas', () => {
  test('debe crear tareas pendientes por defecto', () => {
    const task = createTask('Nueva tarea', new Date('2026-04-14T10:00:00.000Z'));

    expect(task.completed).toBe(false);
    expect(task.text).toBe('Nueva tarea');
  });

  test('debe marcar una tarea como completada y luego reabrirla', () => {
    const { tasks } = appendTask([], 'Tarea para marcar');
    const [created] = tasks;

    const completedList = toggleTaskCompletion(tasks, created.id);
    expect(completedList[0].completed).toBe(true);

    const reopenedList = toggleTaskCompletion(completedList, created.id);
    expect(reopenedList[0].completed).toBe(false);
  });

  test('debe filtrar tareas por pendientes y completadas', () => {
    const first = createTask('Pendiente');
    const second = createTask('Completada');

    const list = [first, { ...second, completed: true }];

    expect(filterTasks(list, TASK_FILTERS.ALL)).toHaveLength(2);
    expect(filterTasks(list, TASK_FILTERS.PENDING)).toHaveLength(1);
    expect(filterTasks(list, TASK_FILTERS.COMPLETED)).toHaveLength(1);
  });

  test('debe calcular estadisticas correctamente', () => {
    const list = [
      { ...createTask('A'), completed: true },
      { ...createTask('B'), completed: false },
      { ...createTask('C'), completed: false },
    ];

    const stats = getTaskStats(list);

    expect(stats.total).toBe(3);
    expect(stats.completed).toBe(1);
    expect(stats.pending).toBe(2);
  });
});
