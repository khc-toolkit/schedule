// components
import PersonalTask from "../../components/PersonalTask";

// hooks
import useTasks from "../../customHooks/useTasks";

// styles
import classes from "./styles.module.css";

export default function TasksPage() {
  const { tasks, doneTask, undoneTask } = useTasks();

  return (
    <div className={classes.root}>
      <div className={classes.tasks}>
        {tasks.map((task) => (
          <PersonalTask
            key={task.id}
            data={task}
            doneTask={doneTask}
            undoneTask={undoneTask}
          />
        ))}
      </div>
    </div>
  );
}
