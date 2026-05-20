import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import Modules from "../components/Modules";
import Innovations from "../components/Innovations";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

import Chatbot from "../components/Chatbot";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Modules />
      <Innovations />
      <Contact />
      <Footer />
      <Chatbot />
    </main>
  );
}