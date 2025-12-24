import { useTasks } from "../store/taskContext";

function Stats() {
  const { tasks } = useTasks();
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const remaining = total - completed;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Stats</h1>
      <p>Total Tasks: {total}</p>
      <p>Completed Tasks: {completed}</p>
      <p>Remaining Tasks: {remaining}</p>
    </div>
  );
}

export default Stats;
