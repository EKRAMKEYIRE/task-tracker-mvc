import Header from "../components/Header";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";

function Home() {
  return (
    <div>
      <Header />
      <TaskInput />
      <TaskList />
    </div>
  );
}

export default Home;
