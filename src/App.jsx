import React from 'react'
import Home from './components/Home'
import './App.css'
import NavBar from './components/NavBar'
const App = () => {
  return (
    <div className='min-h-screen bg-[#31323e] w-full'>
      <NavBar/>
      <Home/>
    </div>
  )
}

export default App