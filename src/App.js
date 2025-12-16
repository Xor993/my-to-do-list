import { useState } from "react";
import './App.css'

export default function App() {
  const [tasks, setTasks] = useState([
    {
      id: 2,
      title: "Make to-do list",
      complited: false,
    },
    {
      id: 1,
      title: "Study ReactJS",
      complited: false,
    },
  ]);

  const [inputText, setInputText] = useState("");

  function addTask() {
    if (inputText === "") return;

    const newTask = {
      id: Date.now(),
      title: inputText,
      complited: false,
    };

    setTasks([newTask, ...tasks]);

    setInputText("");
  }

  function deleteTask(id) {
    setTasks(
      tasks.filter((task) => {
        return task.id !== id;
      })
    );
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) return { ...task, complited: !task.complited };
        else return task;
      })
    );
  }

  function clearList(){
    setTasks([])
  }

  return (
    <div className="card">
      <h1>My To-do List</h1>
      <input
        type="text"
        className="taskInput"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />
      <button onClick={addTask}>Add</button>
      <ul className="taskList">
        {tasks.map((task) => (
          <li key={task.id}>
            <input type="checkbox" checked = {task.complited} onChange={() => toggleTask(task.id)} />
            <p style={{textDecoration: task.complited ? 'line-through' : 'none'}}>{task.title}</p>
            <button className="delitButton" onClick={() => deleteTask(task.id)}>
              X
            </button>
          </li>
        ))}
      </ul>
      <button className="clearButton" onClick={() => clearList()}>Clear</button>
    </div>
  );
}
