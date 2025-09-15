import logo from'../assets/images/swiggy.svg'
import "../components/style/home.css"
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>


<div className='main-nav'>
    <div className="sub-nav" >
    <p id='swig'> <img src={logo} height={40} width={45} style={{backgroundColor:"white", borderRadius:"10px"}} />Swiggy</p>
</div>



<div className="sub-nav">
<ul >
  <li> <Link className='link' to="/corporate">swiggy corporate</Link></li>
 <li><Link className='link' to="/partner">Partner with us</Link></li>
  <li> <Link className='link' to="/app"> Get in app </Link></li>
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


<div>
  <h1  style={{color:"white" , textAlign:"center" , fontSize:"40px"}}> Order Food & groceries. Discover <br />
    best restaurants. Swiggy it!</h1> 
</div>


<div className='locandsearch'>
  <div className='location'>
 <input className='location-box'  type="text"  placeholder="Enter your delivery location"  /> 
 </div>
 <div className='serch'>

 <input className='search-box'  type="text"  placeholder="search for restaurant,item or more"  />
 </div>

</div>



    </div>
  )
}

export default Home