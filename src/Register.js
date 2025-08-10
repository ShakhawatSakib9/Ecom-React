import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';

function Register()
{
  useEffect(() => {
    if (localStorage.getItem('user-info')) {
      navigate('/add');
    }
  }, []);

  const [username, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  async function signup() 
  {
    let items = { username, email, password };
    console.warn(items);

    let result = await fetch('http://127.0.0.1:8000/api/register', {
      method: 'POST',
      body: JSON.stringify(items),
      headers: {
        "content-type": "application/json",
        "accept": "application/json"
      },
    });
    result = await result.json();
    localStorage.setItem("user-info", JSON.stringify(result));
    navigate('/add');
  }

  return (
    <>
    <Header />
    <div className="col-sm-6 offset-sm-3">
      <h1>Register page</h1>
      <input type="text" value={username} onChange={(e) => setName(e.target.value)} placeholder="Name" className="form-control" />
      <br />
      <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="form-control" />
      <br />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="form-control" />
      <br />
      <button onClick={signup} className="btn btn-primary">Sign up</button>
    </div>
    </>
  );
}

export default Register;
