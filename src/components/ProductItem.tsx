import { ADD_TO_CART, PRESCRIPTION_BADGE, UNIT_CURRENCY } from '../common';
import type { ProductInterface } from '../types';

interface ProductItemProps {
  product: ProductInterface;
  onAddToCart: (product: ProductInterface) => void;
}

const ProductItem = ({ product, onAddToCart }: ProductItemProps) => {
  return (
    <div className="product-item">
      {product.isPrescription && (
        <span className="prescription-badge">{PRESCRIPTION_BADGE}</span>  
      )}
      <div className="product-image">
        <img 
          src="/medicine.jpeg"
          alt={product.name}
        />
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">
          {product.price.toLocaleString('vi-VN')} {UNIT_CURRENCY.toUpperCase()}
        </p>
        <button 
          className="btn-add-to-cart"
          onClick={() => onAddToCart(product)}
        >
          {ADD_TO_CART}
        </button>
      </div>
    </div>
  );
};

export default ProductItem;

