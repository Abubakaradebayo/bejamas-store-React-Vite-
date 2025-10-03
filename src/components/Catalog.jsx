import ProductCard from './ProductCard';
import Filters from './Filters';
import { products } from '../data/products.js';

export default function Catalog() {
  return (
    <section className="catalog container">
      <header className="catalog__header">
        <h2 className="h5">Photography</h2>
        <span className="sep">/</span>
        <span className="muted">Premium Photos</span>

        <div className="catalog__sort">
          <span className="muted">Sort By</span>
          <button className="sort-btn">Price ▾</button>
        </div>
      </header>

      <div className="catalog__grid">
        <Filters />
        <div className="products">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      <nav className="pagination">
        <button className="page-arrow">‹</button>
        <button className="page is-active">1</button>
        <button className="page">2</button>
        <button className="page">3</button>
        <button className="page">4</button>
        <button className="page-arrow">›</button>
      </nav>
    </section>
  );
}
