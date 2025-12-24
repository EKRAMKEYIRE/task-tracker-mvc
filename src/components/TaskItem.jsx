import { useTasks } from "../store/taskContext";

function TaskItem({ task }) {
  const { toggleTask, deleteTask } = useTasks();

  return (
    <li className={task.completed ? "completed" : ""}>
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />
        {task.text}
      </div>
      <button onClick={() => deleteTask(task.id)}>Delete</button>
    </li>
  );
}

export default TaskItem;
