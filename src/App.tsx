import {  Routes, Route } from "react-router-dom";
import './App.css';
import Home from './components/screens/Home';
import NavBar from './components/screens/NavBar';
import Footer from "./components/screens/Footer";
import AboutUsPage from "./components/screens/AboutUsPage";
import ContactUsPage from "./components/screens/ContactUsPage";
import ServicesPage from "./components/screens/ServicesPage";
import GalleryPage from "./components/screens/GalleryPage";
import UpcomingEventsPage from "./components/screens/UpcomingEventsPage";
import NewsletterBar from "./components/components/NewsletterBar/NewsletterBar";
import SponsorsPage from "./components/screens/SponsorsPage";

function App() {
  return (
    <>
      {/* NavBar always visible */}
      <NavBar />

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/events" element={<UpcomingEventsPage />} />
        <Route path="/sponsors" element={<SponsorsPage />} />
        <Route path="/contact" element={<ContactUsPage />} />
      </Routes>
      <NewsletterBar />
      <Footer/>
    </>
  );
}

export default App;
