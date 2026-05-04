import React from 'react'
import Hello from './hello'
import Boot from './boot'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Puma from './Puma';
import Adidas from './Adidas';
import Nike from './Nike';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';



function App() {
  return (
     <div>
      <Router>
        <br />
        <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand>Bookmyshoe</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/">Home</Nav.Link>
            <Nav.Link as={NavLink} to="/puma">Puma</Nav.Link>
            <Nav.Link as={NavLink} to="/adidas">Adidas</Nav.Link>
            <Nav.Link as={NavLink} to="/nike">Nike</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
        <Routes>
          <Route path="/" element={<Boot />} />
          <Route path="/puma" element={<Puma />} />
          <Route path="/adidas" element={<Adidas />} />
          <Route path="/nike" element={<Nike />} />
        </Routes>
      </Router>
    </div>
  )
}
export default App


// import Map1 from './map';
// import PropsDemo from './props';

// function App() {
//   return (
//     <div>
//       <h1 style={{ textAlign: 'center' }}>Shoe Listings</h1>
//       <PropsDemo name="Orange" />
//       <Map1 />
//     </div>
//   );
// }
//  export default App;
// ...existing code...
// import { useEffect, useState } from 'react';
// import axios from 'axios';
// import Table from 'react-bootstrap/Table';
// import Button from 'react-bootstrap/Button';
// import 'bootstrap/dist/css/bootstrap.min.css';

// function App() {
//   const [users, setUsers] = useState([]);
//   const [newName, setNewName] = useState('');
//   const [newEmail, setNewEmail] = useState('');

//   useEffect(() => {
//     loadUsers();
//   }, []);

//   const loadUsers = () => {
//     axios
//       .get('https://jsonplaceholder.typicode.com/users')
//       .then(res => setUsers(res.data))
//       .catch(err => console.error('Load users error:', err));
//   };

//   const addUser = () => {
//     if (!newName || !newEmail) return;
//     axios
//       .post('https://jsonplaceholder.typicode.com/users', { name: newName, email: newEmail })
//       .then(res => {
//         setUsers(prev => [...prev, res.data]);
//         setNewName('');
//         setNewEmail('');
//       })
//       .catch(err => console.error('Add user error:', err));
//   };

//   const handleEmailChange = (id, value) => {
//     setUsers(prev => prev.map(u => (u.id === id ? { ...u, email: value } : u)));
//   };

//   const updateUser = id => {
//     const user = users.find(u => u.id === id);
//     if (!user) return;
//     axios
//       .put(`https://jsonplaceholder.typicode.com/users/${id}`, user)
//       .then(res => console.log('Updated:', res.data))
//       .catch(err => console.error('Update error:', err));
//   };

//   const deleteUser = id => {
//     axios
//       .delete(`https://jsonplaceholder.typicode.com/users/${id}`)
//       .then(() => setUsers(prev => prev.filter(u => u.id !== id)))
//       .catch(err => console.error('Delete error:', err));
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2 style={{ textAlign: 'center' }}>Users (axios demo)</h2>
//       <div style={{ marginBottom: 12 }}>
//         <Button variant="primary" onClick={loadUsers}>Reload</Button>
//       </div>

//       <Table striped bordered hover responsive>
//         <thead>
//           <tr>
//             <th>Id</th>
//             <th>Name</th>
//             <th>Email (editable)</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map(u => (
//             <tr key={u.id}>
//               <td>{u.id}</td>
//               <td>{u.name}</td>
//               <td>
//                 <input
//                   type="text"
//                   value={u.email || ''}
//                   onChange={e => handleEmailChange(u.id, e.target.value)}
//                   style={{ width: '100%' }}
//                 />
//               </td>
//               <td>
//                 <Button size="sm" variant="success" onClick={() => updateUser(u.id)} style={{ marginRight: 8 }}>
//                   Update
//                 </Button>
//                 <Button size="sm" variant="danger" onClick={() => deleteUser(u.id)}>
//                   Delete
//                 </Button>
//               </td>
//             </tr>
//           ))}

//           <tr>
//             <td>new</td>
//             <td>
//               <input
//                 type="text"
//                 placeholder="Name"
//                 value={newName}
//                 onChange={e => setNewName(e.target.value)}
//               />
//             </td>
//             <td>
//               <input
//                 type="email"
//                 placeholder="Email"
//                 value={newEmail}
//                 onChange={e => setNewEmail(e.target.value)}
//                 style={{ width: '100%' }}
//               />
//             </td>
//             <td>
//               <Button variant="primary" onClick={addUser}>Add</Button>
//             </td>
//           </tr>
//         </tbody>
//       </Table>
//     </div>
//   );
// }

// export default App;
// // ...existing code...