import { BrowserRouter as Router, Routes, Route , Navigate } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Corporate from './Pages/Corporate'
import Products from './Pages/Products';
import Contact from './Pages/Contact'
function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/About' element={<About />} />
          <Route path='/Corporate' element={<Corporate/>} />
          <Route path='/Products' element={<Products />} />
          <Route path='/Contact' element={<Contact />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App