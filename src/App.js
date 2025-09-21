import react from 'react'
import './App.css'
import Main from './component/Main';
import Home from './component/Home';
import Header from './component/Header';
import Movie from './component/moive';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Movies from './component/movies';
import Moivedetails from './component/Moivedetails';
import Seemore from './component/Seemore';
import Concat from './component/Concat';
import Footer from './component/footer';
import Login from './component/Login';
const App = () => {

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/main' element={<Main />} />
          <Route path="/movies" element={<Movies />}>
            <Route path="seemore" element={<Seemore />} /> {/* Nested Route */}
          </Route>
          <Route path='/moive' element={<Movie />} />
          <Route path='/contact' element={<Concat/>}/>
          <Route path='/footer' element={<Footer/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/moivedetails/:moiveid' element={<Moivedetails />} />

        </Routes>
      </BrowserRouter>

    </>
  )
}
export default App;

