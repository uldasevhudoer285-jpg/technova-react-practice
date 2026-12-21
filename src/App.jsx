import { useState } from 'react';
import ProductCard from './ProductCard.jsx';
import { products } from './products.js';

export default function App() {
  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState('');
  const visibleProducts = products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  function addToCart(product) { setCart((items) => [...items, product]); }
  return <>
    <header className="header"><a className="logo" href="#top">TECH<span>NOVA</span></a><nav aria-label="Основное меню"><a href="#catalog">Каталог</a><a href="#about">О магазине</a></nav><a className="cart" href="#catalog">Корзина <b>{cart.length}</b></a></header>
    <main id="top">
      <section className="hero" id="about"><div><p className="eyebrow">ТЕХНИКА НА КАЖДЫЙ ДЕНЬ</p><h1>Идеи становятся ближе с <em>TechNova.</em></h1><p>Подбирай аксессуары для работы, игр и музыки в одном месте.</p><a className="primary" href="#catalog">Смотреть каталог ↗</a></div><div className="hero-art" aria-hidden="true"><span>✳</span><small>НОВЫЙ ВЗГЛЯД<br/>НА ТЕХНИКУ</small></div></section>
      <section className="catalog" id="catalog"><div className="section-head"><div><p className="eyebrow">ВЫБОР TECHNOVA</p><h2>Популярные товары</h2></div><label>Поиск <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Например, наушники" /></label></div>
        {visibleProducts.length ? <div className="grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart}/>)}</div> : <p>По вашему запросу ничего не найдено.</p>}
      </section>
    </main><footer>© 2026 TechNova · Учебный проект</footer>
  </>;
}
