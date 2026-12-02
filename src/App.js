import React from 'react';
import './App.css';

function App() {
  return (
    <>
    <Main/>
    </>
  );
}

function Main() {
  return (
    <div>
      {/*<input type="text" placeholder="Search users..."></input>
      <input type="dropdown">
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </input>*/}
    <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th></tr>
        </thead>
        <tbody>
          <tr><td>{User1.name}</td>
          <td>{User1.email}</td>
          <td>{User1.role}</td>
            <td>{User1.status}</td></tr>
          
         {/*<tr><td>{User2.name}</td>
          <td>{User2.email}</td>
          <td>{User2.role}</td>
          <td>{User2.status}</td></tr> */} 
        </tbody>
      </table>
      </div>
      );
}

function User1() {
 
    const name = "Bakre Jaafar";
  const email = "bakrejaafar126@gmail.com";
  const role = "Frontend Developer";
    const status = "Active";
  
}

export default App;
