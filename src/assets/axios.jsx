import React, { useEffect, useState } from 'react'
import Table from 'react-bootstrap/Table'
import axios from 'axios'

function Fetch() {
 const [values, setValues] = useState([]);
 const [newName, setNewName] = useState('')
 const [newEmail, setNewEmail] = useState('')

 useEffect(() => {
  axios.get('https://jsonplaceholder.typicode.com/users')
   .then(res => setValues(res.data))
   .catch(error => console.log(error, "some error"))
 }, [])

 function add() {
  const name = newName;
  const email = newEmail;
  if (name && email) {
   axios.post('https://jsonplaceholder.typicode.com/users', {
    name,
    email
   })
    .then(res => {
     setValues([...values, res.data])
     setNewName('')
     setNewEmail('')
    })
    .catch(error => console.log(error))
  }
 }

 function handelChange(id, value) {
  setValues(prev =>
   prev.map(user =>
    user.id === id ? { ...user, email: value } : user
   )
  );
 }

 function updateEmail(id) {
  const userEmail = values.find(element => element.id === id);
  console.log('updating user:', userEmail);

  axios.put(`https://jsonplaceholder.typicode.com/users/${id}`, userEmail)
   .then(res => {
    console.log('updatedUser:', res.data)
   })
   .catch(error => console.log(error));
 }

 function deleteUser(id) {
  axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
   .then(() => {
    setValues(elements => elements.filter(element => element.id !== id))
   })
   .catch(error => console.log(error));
 }

 return (
  <div>
   <Table>
    <thead>
     <tr>
      <th>Id</th>
      <th>Name</th>
      <th>email</th>
     </tr>
    </thead>
    <tbody>
     {values.map((element) => (
      <tr key={element.id}>
       <td>{element.id}</td>
       <td>{element.name}</td>
       <td><input type="text"
        value={element.email}
        onChange={e => handelChange(element.id, e.target.value)}
       /></td>
       <td>
        <button onClick={() => updateEmail(element.id)}>update</button>
        <button onClick={() => deleteUser(element.id)}>del</button>
       </td>
      </tr>
     ))}
     <tr>
      <td></td>
      <td><input type="text"
       placeholder="Name"
       value={newName}
       onChange={(e) => setNewName(e.target.value)} /></td>
      <td><input type="text"
       placeholder="Email"
       value={newEmail}
       onChange={(e) => setNewEmail(e.target.value)} /></td>
      <td><button onClick={add}>add</button></td>
     </tr>
    </tbody>
   </Table>
  </div>
 )
}

export default Fetch