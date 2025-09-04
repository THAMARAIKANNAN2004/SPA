import to from "../../assets/to.jpg"
import jo from "../../assets/you.jpg"
import lo from "../../assets/cloth.jpg"
import Cards from "./Card"
import Nav from "./Nav"
import Footer from "../../Component/Footer"



const Home = () => {
return(
<div>
 <Nav/>
<div className="flex flex-col md:flex-row">
  <img src={to} className="h-64 md:h-screen w-full md:w-1/3 object-cover" alt="image1" />
  <img src={jo} className="h-64 md:h-screen w-full md:w-1/3 object-cover" alt="image2" />
  <img src={lo} className="h-64 md:h-screen w-full md:w-1/3 object-cover" alt="image3" />
</div>
    
 <Cards/>
  <Footer/>
 </div>
    
  
    


)
}

export default Home