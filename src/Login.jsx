import React from 'react'
import { useState } from 'react'
import axios from 'axios'


function Login() {

  const [credentials,setCredentials] = useState({
    email:'',
    password:''
  })
  
  const inputHandler =  (e) =>{
    const {name,value} = e.target 
    setCredentials((old) => ({...old,[name]:value}))
  }

  

const login = async(e) =>{
  e.preventDefault();
  try {
    const response = await axios.post('http://localhost:8080/login',{
      email:credentials.email,
      password:credentials.password
    });
    console.log(response.data);

    if (response.data.id > 0){
      alert('Done');
    } else {
      alert('Failed');
    }
  } catch (error) {
    alert('Login request failed');
    console.error(error);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400">
      <div className="bg-white/80 rounded-xl shadow-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-purple-700">Login to Employee System</h2>
        <form onSubmit={login}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" 
            id="email" 
            name="email" 
            value={credentials.email} 
            onChange={inputHandler}
  
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Enter your email" required />
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" 
            id="password" 
            name="password" 
            value={credentials.password}
            onChange={inputHandler}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Enter your password" required />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-semibold py-2 rounded-lg shadow-md hover:scale-105 transition-transform">Login</button>
        </form>
        <div className="mt-4 text-center text-sm text-gray-600">
          Don't have an account? <a href="/register" className="text-purple-700 hover:underline">Register</a>
        </div>
      </div>
    </div>
  )
}

export default Login