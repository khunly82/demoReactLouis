import { NavLink, Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Velos from './pages/Velos'

function App() {

  return (
    <>
      <header>
        <NavLink to="/">Ma super app</NavLink>
        <br />
        <NavLink to="/about">😒</NavLink>
      </header>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/test' element={<Velos/>}></Route>
      </Routes>
      <footer>Mon super footer</footer>
    </>
  )
}

export default App
