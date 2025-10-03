import { useCart } from '../context/CartContext';

export default function Hero() {
  const { add } = useCart();
  const product = {
    name: 'Samurai King Resting',
    price: 10000,
    img: '/images/dogResting.png'
  };

  return (
    <section className="hero container">
      <h1 className="hero__title">Samurai King Resting</h1>
      <figure className="hero__media">
        <img src="/images/dogResting.png" alt="Samurai King Resting" />
        <figcaption className="chip">Photo of the day</figcaption>
        <button
          className="btn btn--solid hero__cta add-to-cart"
          onClick={(e) => { e.stopPropagation(); add(product); }}
        >
          ADD TO CART
        </button>
      </figure>
    </section>
  );
}
