
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import '@fortawesome/fontawesome-free/css/all.min.css';
import Form from './Form'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import About from './About';
import Contact from './Contact';
import Navbar from './Navbar';


function App() {
  

  return (
    // <>
    //  <Form/>
    // </>

    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Form/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
