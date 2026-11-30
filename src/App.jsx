import Product from './Product';
import Home from './Home';
import Signup from './Signup';
import Pricing from './Pricing';
import Support from './Support';
import About from './About';
import {Route,Routes} from 'react-router-dom'
import './App.css'
import Head from './Head';
function App() {

return (
   
    <>
    <Head/>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/register' element={<Signup/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/pricing' element={<Pricing/>}/>
   <Route path='/support' element={<Support/>}/>
     <Route path='/product' element={<Product/>}/>  
     </Routes>
  
   </>
 
  )
}

export default App
