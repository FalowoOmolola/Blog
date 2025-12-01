import '../styles/About.css'
import { useEffect, useState } from 'react'

export default function About(){
    const [showPosts, setShowPosts] = useState(false)
    
        useEffect(() =>{
            const timer = setTimeout(() => {
                setShowPosts(true);
            }, 500)
            return() => clearTimeout(timer)
        }, [])

    return(
        <div className="aboutContainer" style={{
            opacity: showPosts ? 1 : 0,
            transform: showPosts ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
        }}>
            <div className='aboutHero'>
                <strong><h2>About</h2></strong>
            </div>
            <div className='aboutContent' >
                <h3>In Tech</h3>
                <p>
                    In Tech, we bring you the latest innovations, gadgets and tips 
                    to help you stay ahead in the digital era.
                </p>
                <h3>In Fashion</h3>
                <p>
                    In Fashion, we celebrate style, creativity, and self expression 
                    with insights from global trends to local street wears.
                </p>
                <h3>In Food</h3>
                <p>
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
        </div>
    )
}