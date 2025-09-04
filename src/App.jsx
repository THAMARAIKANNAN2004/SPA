import './App.css'
import { Routes, Route } from "react-router"
// import Count from "./Count/Count"
// import Home from "./Component/Home"
// import Foot from './Component/Footer'
// import To from "./Props/Parent2"
// import ServiceMain from './Service/ServiceMain'
// import Service_1 from './Service/Service1'
// import Create from './CRUD/Create'
// import Flip from './Flipkart/Home/Home'
// import NavBar from "./Component/Nav"
// import CreateEmployee from './CRUD1/Newpost'
// import Sidebar from './CRUD/Side'
// import Newget from './APIcrud/Newget'
import Home from './NEWWEBSITE/Mainhome/Home'
import Main from './NEWWEBSITE/Home1/Main'
import Mainto from './NEWWEBSITE/Home2/Main'
import Homemain from './NEWWEBSITE/Home3/Main'
import Submain from './NEWWEBSITE/Home4/Main'
import Ahome from './NEWWEBSITE/Home5/Main'
import Lasthome from './NEWWEBSITE/Home6/Main'

function App() {
 

  return (
    <>

    
    {/* <Nav/> */}
    
    <main>
      
    <Routes>
    <Route path="/" element={<Home/>}/>
    
    <Route path='/main' element={<Main/>}/>
    <Route path='/mainto' element={<Mainto/>}/>
    <Route path='/homemain' element={<Homemain/>}/>
    <Route path='/sub' element={<Submain/>}/>
    <Route path='/ahome' element={<Ahome/>}/>
    <Route path='/last' element={<Lasthome/>}/>
    {/* <Route path="/home" element={<Home/>}/>
    <Route path="/about" element={<To/>}/>
    <Route path="/user" element={<ServiceMain/>}/>
    <Route path="/service/service_1" element={<Service_1/>}/>
    <Route path='/create' element={<Create/>}/>
    <Route path='/flip' element={<Flip/>}/>
    <Route path='/post' element={<CreateEmployee/>}/>
     <Route path='/side' element={<Sidebar/>}/>
     <Route path='/curd' element={<Newget />}/> */}
   </Routes>
   </main>

    </>
  )
}

export default App
