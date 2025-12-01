import { useEffect, useState } from 'react'
import '../styles/Contact.css'

export default function Contact(){
    const [showPosts, setShowPosts] = useState(false)
    
    useEffect(() =>{
        const timer = setTimeout(() => {
            setShowPosts(true);
        }, 500)
        return() => clearTimeout(timer)
    }, [])

    return(
        <div className="contactContainer" style={{
            opacity: showPosts ? 1 : 0,
            transform: showPosts ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
        }}>
            <div className='contactHero'>
                <strong><h2>Contact Us</h2></strong>
            </div>
            <form className="contactContent" style={{display:"flex", flexDirection:"column",gap:"7px"}}>
                <label>Name:</label>
                <input 
                className='contactInput'
                type="name"
                placeholder="Enter your name"
                name="name"/>
                <label>Email:</label>
                <input 
                className='contactInput'
                type="email"
                placeholder="Enter your Email"
                name="email"/>
                <label>Message:</label>
                <input 
                style={{width:"500px", height:"300px", paddingTop:"0"}}
                type="message"
                placeholder="Enter your Message"
                name="message"/>

                <button type='submit' style={{backgroundColor:"red", padding:"5px", border:"none", borderRadius:"5px", width:"130px"}}>Send Message</button>
            </form>
        </div>
    )
}