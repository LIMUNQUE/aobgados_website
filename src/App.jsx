import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Values from './components/sections/Values';
import AreasDelDerecho from './components/sections/AreasDelDerecho';
import Directorio from './components/sections/Directorio';
import AbogadoDestacado from './components/sections/AbogadoDestacado';
import Contacto from './components/sections/Contacto';
import Footer from './components/layout/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Values />
        <AreasDelDerecho />
        <Directorio />
        <AbogadoDestacado />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
