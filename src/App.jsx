import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import InfoBand from './components/InfoBand';
import Catalog from './components/Catalog';

export default function App() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <InfoBand />
        <Catalog />
      </main>
    </CartProvider>
  );
}
