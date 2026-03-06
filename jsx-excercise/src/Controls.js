// 2.	Create a new file called Controls.js inside src. In this file, create a Delete component that renders a text box and a Delete button. 

import React from 'react';

const Delete = () => {
  return (
    <div>
      <input type="text" placeholder="Enter item to delete" />
      <button>Delete</button>
    </div>
  );
};

// 3.	In the same Controls.js file, create a Controls component that renders the <Delete /> component followed by three additional buttons: Sort by Group, Sort by ID, and Grid / List. Export only Controls from Controls.js. 

const Controls = () => {
  return (
    <div>
      <Delete />
      <button>Sort by Group</button>
      <button>Sort by ID</button>
      <button>Grid / List</button>
    </div>
  );
};

export default Controls;