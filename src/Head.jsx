import {Link} from "react-router-dom";
function Head() {
 let dlmode=()=>{
  document.body.classList.toggle('dl')
 }
  return (
    <>
    <header style={{display:"flex",justifyContent:"space-around"}}>
      <img height={40} width={40}src="https://zerodha.com/static/images/logo.svg" alt=""/>
      <nav style={{display:"flex",gap:"30px",alignItems:"center"}}>
      <Link to={'/register'}><a href="">Signup</a></Link>
      <Link to={'/about'}><a href="">About</a></Link>
      <Link to={'/product'}><a href="">Products</a></Link>
      <Link to={'/pricing'}><a href="">Pricing</a></Link>
      <Link to={'/support'}><a href="">Support</a></Link>
      </nav>
      <button onClick={dlmode} style={{ borderRadius: "50%", border: "1px solid black" }}> D/L</button>

    </header>
   
        </>
  )
}

export default Head
