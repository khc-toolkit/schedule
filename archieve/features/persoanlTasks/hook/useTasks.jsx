// libs
import { useState } from "react";

// constants
import PERSONAL_TASKS from "../constants/personalTasks";

const LS_PREFIX = "i_";

export default function useTasks() {
  const [tasks, setTasks] = useState(() => {
    const doneTasks = [];
    const undoneTasks = [];

    PERSONAL_TASKS.forEach((task) => {
      task.isDone =
        JSON.parse(localStorage.getItem(createKey(task.id))) ?? false;

      if (task.isDone) {
        doneTasks.push(task);
      } else {
        undoneTasks.push(task);
      }
    });

    const tasksSortedByStatus = [...undoneTasks, ...doneTasks];

    return tasksSortedByStatus;
  });

  const doneTask = (id) => {
    setTasks((prev) => {
      let task = null;
      const newTasks = [];

      prev.forEach((t) => {
        if (t.id === id) {
          t.isDone = true;
          task = t;
        } else {
          newTasks.push(t);
        }
      });

      newTasks.push(task);
      return newTasks;
    });

    localStorage.setItem(createKey(id), true);
  };

  const undoneTask = (id) => {
    setTasks((prev) => {
      let task = null;
      const undone = [];
      const done = [];

      prev.forEach((t) => {
        if (t.id === id) {
          t.isDone = false;
          task = t;
        } else {
          if (t.isDone) {
            done.push(t);
          } else {
            undone.push(t);
          }
        }
      });

      return [...undone, task, ...done];
    });

    localStorage.setItem(createKey(id), false);
  };

  return { tasks, doneTask, undoneTask };
}

function createKey(id) {
  return `${LS_PREFIX}${id}`;
}
