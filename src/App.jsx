import Login from './components/Login'
import './App.css'
import Reg from './components/Reg'
import Home from './pages/Home'
import {Route, Routes } from 'react-router-dom'
import About from './components/About'
import Contact from './components/Contact'



export default function App() {
    return(
        <div className="app"  >
            <Routes>
                <Route index element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/contact' element={<Contact />} />
            </Routes>
        </div>        
    )
}
