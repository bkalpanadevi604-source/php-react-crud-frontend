import './Crud.css';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import { useState } from 'react';
import Table from 'react-bootstrap/Table';


function Crud() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const[users,setUsers]=useState([]);
  const [id, setId] = useState(null);
  const listUsers = async () => {
  try {
    const response = await fetch('http://localhost:8080/react-php-crud-backend/php-read.php', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      // body: JSON.stringify(newPostData),
    });

    if (!response.ok) {
      throw new Error('Failed to create post');
    }

    const savedGET = await response.json();
    setUsers(savedGET);
    console.log('Success:', savedGET);
  } catch (error) {
    console.error('Error:', error);
  }
};

  const handleDelete= async (index)=>{
     const response = await fetch('http://localhost:8080/react-php-crud-backend/php-delete.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(users[index]),
    });
    // setUsers(users.filter((_, i) => i !== index));
      // const userToDelete = users[index];
      listUsers();
  };
  const handleEdit=(index)=>{
    const userToEdit = users[index];
    setName(userToEdit.name);
    setEmail(userToEdit.email);
    setId(userToEdit.id);
    // setUsers(users.filter((_, i) => i !== index));
  }
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('name:', name);
    console.log('Email:', email);
    if (id) {
      // Update existing user
      const updatedUser = { id, name, email };
      fetch('http://localhost:8080/react-php-crud-backend/php-update.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedUser),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('Failed to update user');
          }
          return response.json();
        }
        )
        .then((data) => {
          console.log('Success:', data);
          setTimeout(() => {
            listUsers();
          }, 1000);
          // listUsers();
          setId(null);
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    } else {

      const newUser = { name, email };  
      fetch('http://localhost:8080/react-php-crud-backend/php-insert.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newUser),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('Failed to create user');
          }
          return response.json();
        }
        )
        .then((data) => {
          console.log('Success:', data);
          listUsers();
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    }

      // Create new user
    //   const newUser = { name, email };  
    // const newUser = { name, email };
    // setUsers([...users, newUser]);
    setName('');
    setEmail('');
  };

  useState(()=>{
    listUsers();
  }
  ,[]);
  return (

    <div className="Crud">
      <Container style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
    
          <Card  style={{ width: '28rem' }}>
  
      <Card.Header>Crud</Card.Header>
      <Card.Body>
        

         <Form.Label htmlFor="name">name</Form.Label>
      <Form.Control
        type="text"
        id="name"
        aria-describedby="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
         <Form.Label htmlFor="email">Email</Form.Label>
      <Form.Control
        type="email"
        id="email"
        aria-describedby="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Button variant="primary" onClick={handleSubmit}>
        submit
      </Button>
      </Card.Body>
    </Card>
    </Container>
        <Table striped bordered hover>
      <thead>
        <tr>
          <th>name</th>
          <th>Email</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user, index) => (
          <tr key={index}>
            <td>{user.name}</td>
            <td>{user.email}</td>

            <td>
              <Button variant="warning" onClick={() => handleEdit(index)}>
                Edit
              </Button>{' '}
              <Button variant="danger" onClick={() => handleDelete(index)}>
                Delete
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
    </div>
  );
}

export default Crud;
