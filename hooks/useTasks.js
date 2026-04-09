import { useEffect, useState } from 'react';
import { loadTasks, saveTasks } from '../storage/taskStorage';

let globalTasks = [];
let listeners = [];

export default function useTasks() {
  const [tasks, setTasks] = useState(globalTasks);

  useEffect(() => {
    async function fetch() {
      const stored = await loadTasks();
      globalTasks = stored;
      setTasks(stored);
    }
    fetch();
  }, []);

  const addTask = async (task) => {
    globalTasks = [...globalTasks, task];
    setTasks(globalTasks);
    listeners.forEach((fn) => fn(globalTasks));
    await saveTasks(globalTasks);
  };

  useEffect(() => {
    const listener = (updated) => setTasks(updated);
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  }, []);

  return { tasks, addTask };
}
