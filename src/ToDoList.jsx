// ToDoList.jsx

import React from 'react';

// Part B, Step 2: Destructure the 'tasks' prop
function ToDoList({ tasks }) {

  return (
    <div>
      <h2>My Tasks</h2>
      <ul>

        {/* Part B, Step 2: Use .map() to display the list */}
        {tasks.map((task, index) => (
          <li key={index}>
            {task}
          </li>
        ))}

      </ul>
    </div>
  );
}

export default ToDoList;