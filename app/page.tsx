import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import Configurator from '@/components/configurator';
import Brands from '@/components/brands';
import CarSelector from '@/components/car-selector';
import Footer from '@/components/footer';

export default function HomePage() {
  return (
    <div className="bg-ink">
      <Navbar />
      <main>
        <Hero />
        <Configurator />
        <Brands />
        <CarSelector />
      </main>
      <Footer />
    </div>
  );
}
