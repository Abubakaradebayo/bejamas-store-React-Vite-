import { useEffect } from 'react';
import { useCart } from '../context/CartContext';

export default function CartPanel({ open, onClose }) {
  const { items, clear } = useCart();

  useEffect(() => {
    const close = () => onClose();
    if (open) {
      document.addEventListener('click', close);
      return () => document.removeEventListener('click', close);
    }
  }, [open, onClose]);

  return (
    <div className={`cart-panel ${open ? 'open' : ''}`} id="cart-dropdown">
      <div className="cart-panel__title">Cart</div>
      <div id="cart-items" className="cart-items">
        {items.map((it, idx) => (
          <div className="cart-item" key={idx}>
            <img src={it.img} alt={it.name} />
            <div>
              <div style={{ fontWeight: 600 }}>{it.name}</div>
              <div>${Number(it.price).toFixed(2)}</div>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="muted" style={{ padding: 8 }}>Your cart is empty.</div>}
      </div>
      <div className="cart-panel__footer">
        <button id="clear-cart" className="btn btn--ghost" onClick={clear}>CLEAR</button>
      </div>
    </div>
  );
}
