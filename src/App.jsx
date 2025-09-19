import React from 'react'
import Navbar from './Component/Navbar'
import Hero from './Component/Hero'
import Headlinecards from './Component/Headlinecards'
import Food from './Component/Food'
import Category from './Component/Category'

function App() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Headlinecards/>
      <Food/>
      <Category/>
    </div>
  )
}

export default App