import React from 'react'
import Home from './home/Home'
import { Navigate, Route,Routes } from 'react-router-dom'
import Courses from './courses/Courses'
import Signup from './components/Signup'
import Login from './components/Login'
import Contacts from './contacts/Contacts'
import toast, { Toaster } from 'react-hot-toast';
import { useAuth } from './context/Authprovider'

function app(){
  const[authuser,setAuthuser]=useAuth()
  console.log(authuser)
  return (
    <>
    <div className='dark:bg-slate-900 dark:text-white'>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/course' element={authuser?<Courses/>:<Navigate to='/signup'/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/contact' element={<Contacts/>}/>
    </Routes>
     <Toaster />
    </div>
    </>
  )
}

export default app
