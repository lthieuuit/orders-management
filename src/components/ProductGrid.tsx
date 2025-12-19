import { NO_PRODUCTS_FOUND } from '../common';
import type { ProductInterface } from '../types';
import ProductItem from './ProductItem';

interface ProductGridProps {
  products: ProductInterface[];
  onAddToCart: (product: ProductInterface) => void;
}

const ProductGrid = ({ products, onAddToCart }: ProductGridProps) => {
  if (products.length === 0) {
    return (
      <div className="no-products">
        <p>{NO_PRODUCTS_FOUND}</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductItem 
          key={product.id} 
          product={product} 
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

export default ProductGrid;

