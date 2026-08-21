import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import About from "./pages/About"
import Empowerment from "./pages/Empowerment"
import Services from "./pages/Services"
import Impact from "./pages/Impact"
import Ecosystem from "./pages/Ecosystem"

function App() {

  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element = {<Home/>}/>
        <Route path="/about" element = {<About/>}/>
        <Route path="/empowerment" element = {<Empowerment/>}/>
        <Route path="/services" element = {<Services/>}/>
        <Route path="/impact" element = {<Impact/>}/>
        <Route path="/ecosystem" element = {<Ecosystem/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
