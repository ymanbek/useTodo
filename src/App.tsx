import { useState } from "react";
import { useTodo } from "./hook/useTodo";

const App = () => {
  const { todos, addTodo, deleteTodo, toggleTodo } = useTodo();
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };
  return (
    <div className="flex flex-col items-center m-20">
      <h1 className="font-bold text-3xl mb-15">Todo List</h1>
      <div className="flex gap-9 mb-20">
        <input
          type="text"
          placeholder="New task..."
          className="border w-2xs h-10 border-green-400"
          value={text}
          autoFocus
          onChange={(e) => setText(e.target.value)}
        />
        <button
          onClick={handleAdd}
          className="rounded-2xl bg-amber-800 text-white py-1 px-5 cursor-pointer"
        >
          +Add
        </button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center justify-around ">
            <div className="w-2xl h-fit bg-blue-400 py-4 rounded-2xl items-center text-2xl text-white mb-5 shadow-2xl flex justify-around">
              <span
                onClick={() => toggleTodo(todo.id)}
                className={`${
                  todo.completed ? "line-through" : ""
                } cursor-pointer`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="bg-white rounded-2xl py-2 px-5 text-red-600 text-[20px] cursor-pointer"
              >
                🗑 Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
