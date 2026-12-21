export default function ProductCard({ product, onAdd }) {
  return <article className="product">
    <div className="product-art" aria-hidden="true">{product.icon}</div>
    <p className="category">{product.category}</p>
    <h3>{product.name}</h3>
    <div className="product-bottom"><strong>{product.price.toLocaleString('ru-RU')} сум</strong>
      <button type="button" onClick={() => onAdd(product)}>Добавить</button></div>
  </article>;
}
