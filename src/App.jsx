import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

// Import page components
import Home from './pages/Home';
import Destination from './pages/Destination';
import Journal from './pages/Journal';
import Gallery from './pages/Gallery';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destination" element={<Destination />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </Router>
);
}

export default App;
