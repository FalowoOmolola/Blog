const Blog = ({image, title, date}) =>{
    return(
        <div className="blogContainer">
            <img style={{height: '70%', width:'100%'
            }} src={image} alt="blogImg" />
            <div style={{backgroundColor:"white", color:"black", height:'30%', padding:'0 15px 20px 5px'}}>
                <h2 style={{marginBottom:"2px", color:"black"}}>{title}</h2>
                <p style={{color:"black"}}>{date}</p>
                <a href="/"><button style={{backgroundColor:"red", padding:"8px", border:"none", borderRadius:"5px"}}>Continue Reading</button></a>
            </div>
        </div>
    )
}
export default Blog