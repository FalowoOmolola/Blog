import React from 'react'
import '../styles/NavBar.css'

const Navbar =()=>{
    return(
        <nav className="nav-bar"style={{display:"flex", justifyContent:"right", gap:"15px", paddingBottom:"20px"}} >
            <a href = "#home" style={{textDecoration:"none"}}>Home</a>
            <a href = "#about" style={{textDecoration:"none"}}>About</a>
            <a href = "#blogs" style={{textDecoration:"none"}}>Blogs</a>
            <a href = "#contact" style={{textDecoration:"none"}}>Contact</a>
       </nav>
    )
}
export default Navbar