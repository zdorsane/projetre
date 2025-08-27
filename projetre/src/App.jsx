
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Cart from './Pages/Cart';
import Checkout from './Pages/Checkout';
import './App.css';



function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
          
            <Route path="/" element={<Home />} />
            
            
            <Route path="/about" element={<About />} />
            
            
            <Route path="/contact" element={<Contact />} />
            
            
            <Route path="/cart" element={<Cart />} />
            
            
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </main>
        <Footer />
      </div>
      </Router>
  );
}
    


export default App
