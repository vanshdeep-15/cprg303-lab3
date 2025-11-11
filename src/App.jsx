// App.jsx

import React, { useState } from 'react';
import ToDoList from './ToDoList';

// This imports the default CSS.
import './App.css'; 

function App() {

  // Part A: State Management
  const [tasks] = useState([
    'Do laundry',
    'Go to gym',
    'Walk dog'
  ]);

  return (
    <div className="App">
      <h1>My To-Do List</h1>

      {/* Part B, Step 1: Pass the tasks array to the ToDoList component */}
      <ToDoList tasks={tasks} />

    </div>
  );
}

export default App;