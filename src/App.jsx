import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './Pages/Home/Home';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Section2 from './Pages/Home/Section2';



function App() {
  return (
    <Router>
       <Header />
      <Routes>
        <Route path="/" element={<Home />} /> 
          <Route path="/about" element={<Section2 />} /> 
      </Routes>
       <Footer />
    </Router>
  )  
}

export default App;
