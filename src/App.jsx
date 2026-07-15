import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ContactPage from "./components/sections/ContactPage";
import AboutPage from "./components/sections/AboutPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/our-story" element={<AboutPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
