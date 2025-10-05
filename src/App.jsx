import './App.css'
import { Route, Routes } from "react-router-dom";

import Cart from './pages/Cart'
import Footer from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Navbar from './components/Navbar'
import Pizza from './pages/Pizza'
import NotFound from './components/NotFound';
import Profile from './components/Profile';



function App() {

  return (
    <>
      <Navbar/>
      <main className='flex-grow-1'>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/register' element={<Register />}/>
          <Route path='/login' element={<Login />}/>
          <Route path='/cart' element={<Cart />}/>
          <Route path='/pizza/p001' element={<Pizza />}/>
          <Route path='/profile' element={<Profile />}/>
          <Route path='*' element={<NotFound />}/>
          <Route path='/404' element={<NotFound />} />
        </Routes>
      </main>
      <Footer/>
    </>
  )
}

export default App
