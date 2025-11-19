import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomeMain from "./pages/Home/HomeMain";
import About from "./pages/About/Hero";
import Faq from "./pages/FAQs/Faq";
import Contact from "./pages/Contact/Contact";
import Online from "./pages/BookOnline/Online";   // <-- BOOK ONLINE PAGE

function App() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomeMain />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/online" element={<Online />} /> {/* <-- Added route */}
      </Routes>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
