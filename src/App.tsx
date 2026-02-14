import { Header } from "./app/components/Header";
import { Hero } from "./app/components/Hero";
import { About } from "./app/components/About";
import { Quote } from "./app/components/Quote";
import { Inventory } from "./app/components/Inventory";
import { Gallery } from "./app/components/Gallery";
import { Accessories } from "./app/components/Accessories";
import { VirtualReality } from "./app/components/VirtualReality";
import { ArtificialIntelligence } from "./app/components/ArtificialIntelligence";
import { Footer } from "./app/components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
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

export default App;