import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Inventory } from "./components/Inventory";
import { Gallery } from "./components/Gallery";
import { Accessories } from "./components/Accessories";
import { VirtualReality } from "./components/VirtualReality";
import { ArtificialIntelligence } from "./components/ArtificialIntelligence";
import { Quote } from "./components/Quote";
import { About } from "./components/About";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Inventory />
        <Gallery />
        <Accessories />
        <VirtualReality />
        <ArtificialIntelligence />
        <Quote />
        <About />
      </main>
      <Footer />
    </div>
  );
}
