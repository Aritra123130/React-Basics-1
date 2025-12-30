import React from 'react'
import './Navbar.css'

const Navbar = (props) => {
    console.log(props);
  return (
    <div >
      
      <div id='hui'>
         <h1>{props.user}</h1>
      <h1>{props.age}</h1>
      </div>
     
    </div>
  )
}

export default Navbar
