import { useEffect, useState } from "react";

import { BiChevronDownCircle } from "react-icons/bi";
import { BiCircle } from "react-icons/bi";
import { BiSolidTrash } from "react-icons/bi";

const Todo = () => {
  // This is useful if we are not storing data in localstorage
  // const [tasks, setTasks] = useState([]);

  // This is useful if we are storing data in localstorage
  const [tasks, setTasks] = useState(()=>{
    const savedTasks = localStorage.getItem("task");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // This is a hook that allow the application to load the right thing from localstorage when the page is refreshed or reloaded. It will save the tasks to localstorage whenever the tasks state changes.
  useEffect (()=>{
    // JSON.stringify(tasks); convert js value to a JSON string
    localStorage.setItem("task", JSON.stringify(tasks));
  }, [tasks]);

  const [taskInput, setTaskInput] = useState("");

  // Add a new task
  const addTask = (e) => {
    e.preventDefault();

    if (!taskInput || taskInput === "") {
      window.alert("You must write a task");
    }

    if (taskInput.trim()) {
      const newTask = {
        id: Date.now(),
        text: taskInput,
        done: false,
      };
      // Fix: Update `tasks` state by list
      setTasks([...tasks, newTask]);

      // We use settaskinput("") to reset task
      setTaskInput("");
      console.log(newTask);
    }
  };

  // Delete a single task
  const deleteTask = (taskId) => {
    // we use if function to confirm if the user wants to delete the task
    if (window.confirm("Are you sure you want to delete this task?")) {
      // we use filter to remove the task with the specified id from the tasks array
      setTasks(tasks.filter((task) => task.id !== taskId));
    }
  };

  // Clear all tasks
  const clearAllTasks = () => {
    if (window.confirm("Are you sure you want to delete all tasks")) {
      setTasks([]);
    }
  };

  //  Toggle done

  const toggleDone = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              done: !task.done,
            }
          : task
      ),
    );
  };


  

  return (
    <section className="grid grid-cols-1 mx-auto px-8">
      {/* container f the entire layout */}
      <div className="container mt-[100px] grid grid-cols-1 gap-[10px]  lg:w-[1000px] ">
        {/* Title and Subtitle */}
        <div className="task-header  mb-[10px] grid grid-cols-1 ">
          <h1 className="font-bold text-3xl lg:text-4xl ">Todo App</h1>
          <span className="text-gray-300 font-medium text-[20px] lg:text-2xl ">Stay organized, achieve more</span>
        </div>
        {/* Input field form */}
        <form className="task-form flex flex-col sm:flex-row md:flex-row lg:flex-row  w-full sm:w-[80%] md:w-[80%] rounded-[5px] bg-[#233040] text-white/90" onSubmit={addTask}>
          <input
            className="task-input w-full p-[18px] rounded-[5px] text-black/90 text-[20px]"
            type="text"
            id="task-input"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="Write your task ..."
          />
          <button type="submit" className="p-[15px] w-full sm:w-[20%] md:w-[20%] lg:w-[20%] rounded-[5px] bg-[#2b6efd] text-[#d9e4e9] cursor-pointer">
            Add
          </button>
        </form>
        {/* Task list based on input */}
        <ul className="task-list text-gray-300 text-[18px] w-[100%] flex flex-col gap-[10px] mt-[30px] font-[24px]">
          {tasks.map((task) => (
            <li key={task.id} className="w-full flex justify-between bg-[#31415c] py-[12px] px-[15px] rounded-[4px] gap-[8px] ">
              <div >
                <span className={task.done? "done" : ""}>{task.text}</span>
              </div>

              {/* Delete icon  */}
              <div className="task-btns flex items-center justify-center gap-[9px] ">
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  <BiSolidTrash />
                </button>
                <button className="done-btn" onClick={()=>toggleDone(task.id)}>
                  {task.done? <BiChevronDownCircle/> : <BiCircle /> }
                </button>
              </div>
            </li>
          ))}
        </ul>
                
        {/* Button */}

        {/* task.length is a condition statement, that tell what to happen if the length is greater than zero */}
        {tasks.length > 0 && (
          <div className="clear-all-container">
            <button id="clear-all" onClick={clearAllTasks}>
              Clear All Tasks
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Todo;
