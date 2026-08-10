import {BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'

// page imports
import Home from './pages/Home';
import About from './pages/About';
export default function App() {

    return (
        <BrowserRouter>
            <Routes>
               <Route path="/" element={<Home/>}/>  {/*Home Page*/}
                <Route path="/About" element={<About/>}/> {/*About Page*/}
            </Routes>
        </BrowserRouter>
    )
}