import { useState } from 'react';
import { useCart } from '../context/CartContext';
import CartPanel from './CartPanel';

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header container">
      <div className="brand">BEJAMAS_</div>

      <button
        className="icon-btn"
        id="cart-toggle"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={(e) => { e.stopPropagation(); setOpen((v) => !v); }}
      >
        <img src="/images/cart.png" alt="Cart" />
        <span className="badge" id="cart-count">{count}</span>
      </button>

      <CartPanel open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
