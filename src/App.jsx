import React from 'react'
import './App.css'
import Nav from './Components/Navbar.jsx'
import Button from './Components/Button.jsx'
const App  = () => {
  
  return (
    <div>
      <Nav user = 'Aritra' age = '28'/>
      <Nav user = 'Shyam' age = '30' />
      <Nav user = 'Ram' age = '28'/>
      <Nav user = 'Jam' age = '30' />
      <Button name = 'Submit'/>
      <Button name= 'Login'/>
    </div>
  )
}

export default App ;

