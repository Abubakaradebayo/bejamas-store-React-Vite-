import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { add } = useCart();
  const { name, category, price, img, cartImg } = product;

  return (
    <article className="card">
      <div className="card__img-wrap">
        <img src={img} alt={name} />
        <button
          className="card__cta add-to-cart"
          onClick={(e) => { e.stopPropagation(); add({ name, price, img: cartImg || img }); }}
        >
          ADD TO CART
        </button>
      </div>
      <div className="card__meta">
        <div className="kicker">{category}</div>
        <h4 className="card__title">{name}</h4>
        <div className="price">${price.toFixed(2)}</div>
      </div>
    </article>
  );
}
