import {Routes, Route} from 'react-router-dom' 
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'

import Home from './Pages/Home/home'
import About from './Pages/About/about'
import Contact from './Pages/Contact/contact'
import Services from './Pages/Services/services'

const App = () => {
  return (
    <div>
        <Navbar/>      

        <Routes>
          <Route path='/contact' element = {<Contact/>}/>
          <Route path='/home' element = {<Home/>}/>
          <Route path='/about' element = {<About/>}/>
          <Route path='/services' element = {<Services/>}/>
        </Routes>
  
        <Footer/>
    </div>
  )
}

export default App