'use client'
import About from "./components/About";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Work from "./components/Work";
import Contact from "./Contact";
import MusicPlayer from './components/MusicPlayer'

export default function Home() {
  return (
    <>
    <Navbar />
    <MusicPlayer />
    <Header />
    <About />
    <Work  />
    <Contact />
    <Footer />
    </>
  );
}
