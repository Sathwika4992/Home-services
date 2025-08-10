
import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './Pages/LandingPage/LandingPage'
import Login from './Pages/Login/Login'
import Register from './Pages/Register/Register'
import BookingPage from './Pages/Booking/BookingPage'



function App() {
 

  return (
    <>
    <Routes>
      <Route path='/' element={<LandingPage/>} />
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/booking/:serviceId' element={<BookingPage/>} />
   
    </Routes>
    
    
    </>
      
  )
}

export default App
