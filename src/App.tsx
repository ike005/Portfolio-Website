import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/layout/navbar';
import Footer from './components/layout/footer';
import Home from './pages/Home';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Navbar />
          <Routes>
              <Route path="/" element={<Home />} />
          </Routes>
          <Footer />
      </Router>
    </>
  )
}

export default App
