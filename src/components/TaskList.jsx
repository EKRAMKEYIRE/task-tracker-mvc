import { useTasks } from "../store/taskContext";
import TaskItem from "./TaskItem";

function TaskList() {
  const { tasks } = useTasks();

  if (tasks.length === 0) return <p>No tasks yet.</p>;

  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}

export default TaskList;
