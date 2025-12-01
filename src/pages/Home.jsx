import Blog from '../components/Blog'
import blog1 from '../assets/blog1.png'
import blog2 from '../assets/blog2.jpg'
import blog3 from '../assets/blog3.jpg'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import '../styles/Home.css'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { MdOutlineLocationOn, MdOutlineMail, MdOutlinePhone } from 'react-icons/md'
import { FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa6'


const Home = () => {
    const [showPosts, setShowPosts] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowPosts(true);
        }, 500)
        return () => clearTimeout(timer)
    }, [])

    return (
        <div className='.hero-containter'
            style={{
                opacity: showPosts ? 1 : 0,
                transform: showPosts ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.8s ease, transform 0.8s ease",
            }}>
            <div style={{ width: "100%" }}>
                <Navbar />
                <Hero />
            </div>
            <div id='about' style={{ backgroundColor: "#242424", padding: "30px" }}>
                <h1 >About Us</h1>
                <p>Welcome to our blog where technlogy, fashion and food collide in the most
                    inspiring way
                    <p>
                        we are a team of curious minds, trendsetters. and food lvers passionate
                        about exploring the worlds that shape our daily lives
                    </p>
                </p>
                <p>
                    In Tech, we bring you the latest innovations, gadgets and tips
                    to help you stay ahead in the digital era.
                    In Fashion, we celebrate style, creativity, and self expression
                    with insights from global trends to local street wears.
                    In Food, we share delicious recipes, fod reviews, and culinary
                    adventures that will excite your taste buds
                </p>
                <p>
                    At Our Blog, we belive life is best enjoyed when youre informed,
                    inspired and well fed. Whether you're a tech enthusiast,
                    a style lover, or a foodie (or all three!),
                    there's something here for you.
                    Let's Explore Together.
                </p>
            </div>

            <div className='blogHeader' id='blogs' style={{ padding: "30px" }}>
                <h1 style={{ color: "white" }}>Blog</h1>
                <p>Our Latest Web Design Tip, Tricks, insight and Resources off the press</p>
            </div>
            <div className='blogPost'>

                <Blog title="Tech Industry" date="June 25 2025" image={blog1} />

                <Blog title="Fashion Industry" date="January 25 2025" image={blog3} />

                <Blog title="Food Industry" date="March 25 2025" image={blog2} />


            </div>
            <div className='contact' id='contact' style={{ padding: "30px" }}>
                <h1>Contact Us</h1>
                <div style={{ display: "flex", flexDirection: "row", justifyContent:"space-between" }}>
                        <div>
                            <h3 > The Blog for impatient Dennis</h3>
                            <p>for more enquiries....</p>
                        </div>
                        <div>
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
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <div>
                                <h4>Phone Numbers</h4>

                                <p><MdOutlinePhone style={{ fontSize: "20px", paddingRight: "8px", color: "red" }} />08034566433</p>
                                <p><MdOutlinePhone style={{ fontSize: "20px", paddingRight: "8px", color: "red" }} />08023453214, 08023453214</p>
                                <p><MdOutlinePhone style={{ fontSize: "20px", paddingRight: "8px", color: "red" }} />09235934244, 08023453214</p>
                            </div>
                            <div>
                                <h4>Address</h4>
                                <p> <MdOutlineLocationOn style={{ fontSize: "20px", paddingRight: "8px", color: "red" }} /> office 31 dome alagbaka</p>
                                <p>head office:ycfvbjkzsfgbkjnjhnkmrfdv</p>
                            </div>
                        </div>
                        <div >
                            <h4>For more infrmation</h4>
                            <p>Reach out to us at</p>
                            <p><MdOutlineMail style={{ fontSize: "20px", paddingRight: "8px", color: "red" }} />dennistemoye@gmail.com</p>
                            <p><MdOutlineMail style={{ fontSize: "20px", paddingRight: "8px", color: "red" }} />dennistemoye@gmail.com</p>
                        </div>
                    </div>
                </div>
            </div>
            <hr />
            <div className='footer' style={{ padding: "20px", display: "flex", justifyContent: "space-between" }}>
                <div>
                    <h1>Blockio</h1>
                    <p>fast crypto trading at your fingertip</p>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <p>Need Help?</p>
                    <a href="#" style={{ textDecoration: "none" }}>Home</a>
                    <a href="#about" style={{ textDecoration: "none" }}>About</a>
                    <a href="#blogs" style={{ textDecoration: "none" }}>Blogs</a>
                    <a href="#contact" style={{ textDecoration: "none" }}>Contact</a>
                </div>
                <div>
                    <p>Community</p>
                    <p><strong><FaTwitter style={{ paddingRight: "10px", color: "red" }} />X</strong></p>
                    <p><strong><FaLinkedin style={{ paddingRight: "10px", color: "red" }} />LinkedIn</strong></p>
                    <p><strong><FaInstagram style={{ paddingRight: "10px", color: "red" }} />Instagram</strong></p>
                </div>
                <div>
                    <p>Follow us on</p>
                    <p><strong><FaTwitter style={{ paddingRight: "10px", color: "red" }} />X</strong></p>
                    <p><strong><FaLinkedin style={{ paddingRight: "10px", color: "red" }} />LinkedIn</strong></p>
                    <p><strong><FaInstagram style={{ paddingRight: "10px", color: "red" }} />Instagram</strong></p>
                </div>

            </div>

        </div>
    )
}
export default Home