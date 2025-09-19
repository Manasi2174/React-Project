import { useState } from 'react'
import './App.css';
import "./index.css"; 
import { Route, Routes } from 'react-router-dom';
import Welcome from './Welcome';
import Login from './Login';
import Register from './Register';
import Dashboard from './Dashboard';
import Users from './Users';
import Profile from './Profile';
import Footer from './Footer';

function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<Welcome/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/dashboard' element={<Dashboard/>}></Route>
        <Route path='/users' element={<Users/>}></Route>
        <Route path='/profile' element={<Profile/>}></Route>
        <Route path='/footer' element={<Footer/>}></Route>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
