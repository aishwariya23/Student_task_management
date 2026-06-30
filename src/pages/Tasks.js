import { useState, useMemo, useCallback, useEffect } from "react";
import TaskItem from "../components/TaskItem";
import debounce from "../utils/debounce";
import throttle from "../utils/throttle";

function Tasks() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React" },
    { id: 2, title: "Practice Redux" },
    { id: 3, title: "Revise Hooks" },
  ]);

  const [taskInput, setTaskInput] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    document.title = `Tasks: ${tasks.length}`;
  }, [tasks]);

  const addTask = useCallback(() => {
    if (taskInput.trim() === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: taskInput,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTaskInput("");
  }, [taskInput]);

  const throttledAddTask = useMemo(() => {
    return throttle(addTask, 1000);
  }, [addTask]);

  const debouncedSearch = useMemo(() => {
    return debounce((value) => {
      setSearch(value);
    }, 500);
  }, []);

  const filteredTasks = useMemo(() => {
    console.log("Filtering tasks...");

    return tasks.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [tasks, search]);

  return (
    <div>
      <h1>Tasks Page</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
      />

      <button onClick={throttledAddTask}>
        Add Task
      </button>

      <br />
      <br />

      <input
        type="text"
        placeholder="Search task"
        onChange={(e) => debouncedSearch(e.target.value)}
      />

      <h2>Task List</h2>

      <ul>
        {filteredTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}

export default Tasks;