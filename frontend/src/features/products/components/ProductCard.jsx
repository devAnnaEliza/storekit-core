import { Link } from 'react-router-dom'

import { formatPrice } from '@/lib/currency'

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`}>
        <div className="product-card__media">
          <img src={product.image} alt="" loading="lazy" />
        </div>
        <div className="product-card__details">
          <h3>{product.name}</h3>
          <p>{formatPrice(product.price)}</p>
          <span aria-hidden="true">↗</span>
        </div>
      </Link>
    </article>
  )
}

export default ProductCard
