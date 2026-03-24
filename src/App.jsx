
import React from 'react'
import NavBar from './components/NavBar'
import { Route, Routes, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import SeatLayout from './pages/SeatLayout'
import MyBookings from './pages/MyBookings'
import Favorites from './pages/Favorites'
import Footer from './components/Footer'
import {Toaster} from 'react-hot-toast'
import SignUp from './pages/SignUp'
import Login from './pages/Login'


const App = () => {
  const isAdminPage = useLocation().pathname.startsWith('/admin')
  return (
    <>
    <Toaster/>
    {!isAdminPage && <NavBar/>}
      <Routes>
        <Route path='/' element={<HomePage/>}></Route>
        <Route path='/movies' element={<Movies/>}></Route>
        <Route path='/movies/:id' element={<MovieDetails/>}></Route>
        <Route path='/movies/:id/:date' element={<SeatLayout/>}></Route>
        <Route path='/bookings' element={<MyBookings/>}></Route>
        <Route path='/favorite' element={<Favorites/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/signUp' element={<SignUp/>}></Route>
      </Routes>
    {!isAdminPage && <Footer/>}
    </>
  )
}

export default App