import logo from'../assets/images/swiggy.svg'
import "../components/style/home.css"
function Home() {
  return (
    <div>
<div className='main-nav'>
    <div className="sub-nav" >
    <p id='swig'> <img src={logo} height={40} width={45} style={{backgroundColor:"white", borderRadius:"10px"}} />Swiggy</p>
   
</div>
<div className="sub-nav">
<ul >
  <li> swiggy corporate</li>
  <li>partner with us</li>
  <li> Get in app</li>
</ul>
<div className="lside-img">
<img class="lside-icon" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png" alt="left_img" height={500}></img>
</div>

<div className='rside-img'>
  <img class="rside-icon" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png" alt="right_img" height={500}></img>
</div>
<button className='sbtn' >signin</button>
</div>
</div >

<main>
  <h1  style={{color:"white" , textAlign:"center" , fontSize:"40px"}}> Order Food & groceries. Discover <br />
    best restaurants. Swiggy it!</h1> 
</main>
<main>
  <input type="text"  placeholder="Enter your delivery location"  />
  <p>jj</p>
</main>



    </div>
  )
}

export default Home