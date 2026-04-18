import React, { useState } from "react";
import ChildComponent from "./ChildComponent";

const ParentComponent = () => {
  const [users, setUsers] = useState([]);

  const addUser = (newUser) => {
    setUsers([...users, { ...newUser, id: Date.now() }]);
  };

  return (
    <div>
      <h6>User Directory</h6>
      <ChildComponent onAddUser={addUser} />

      <h3>Submitted Users:</h3>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - ({user.age} years old)
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ParentComponent;
