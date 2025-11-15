import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import  Navbar  from './components/Navbar.jsx'
import { Serviceheader } from './components/Serviceheader.jsx'
import ServiceCard  from './components/Servicecard.jsx'
import  MovingLogos from './components/MovingLogo.jsx'
import Services from './components/Services.jsx'

function App() {
  

  return (
    <>
      <Navbar/>
      <Serviceheader/>
      <Services/>
      <MovingLogos/>
    </>
  )
}

export default App
