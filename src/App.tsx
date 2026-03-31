import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Differentials } from "./components/Differentials";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { PracticeAreas } from "./components/PraticeAreas";
import { Team } from "./components/Team";
import { Testimonials } from "./components/Testimonials";


export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header /> 
      <Hero /> 
      <About /> 
      <PracticeAreas />
      <Differentials />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}