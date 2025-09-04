import low from "../../assets/ios.webp"
import Navbar from "./Nav"
import Card from "./Card"
import Footer from "../../Component/Footer"




const Mainto = () => {
return(
<div>
  <Navbar/>
 

  
         
<div className="relative">
 
  <img src={low} className="h-screen w-full object-cover" alt="image1"/>

  <div className="absolute bottom-120 left-30  ">
    <h1 className="text-black text-1xl font-semibold">
      Spring for Men's 2019
    </h1>
  </div>
  <h1 className="text-orange-800 text-7xl absolute bottom-70 left-30 font-semibold">
    Opening Ceremony <br/>Men's.</h1>

  <h1 className="text-orange-800 text-1xl absolute bottom-50 left-30 font-semibold">
    Mens Spring Fashion Scarves Infinity Eternity Cowl Neck Scarves Men Fashion Scarf Men.</h1>
</div>
 <Card/>
 <Footer/>
</div>


)
}

export default Mainto