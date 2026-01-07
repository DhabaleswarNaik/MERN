import React, { useState, useEffect } from 'react';
import './App.css';
import UserForm from "./userForm";
import UserList from './userList';
function App() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/users");
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="App">
      <UserForm fetchUsers={fetchUsers} />
      <UserList users={users} />
    </div>
  );
}

export default App;
