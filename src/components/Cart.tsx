import { NO_CART_ITEMS, ORDER_DETAILS } from '../common';
import type { OrderItemInterface } from '../types';


interface CartProps {
  cartItems: OrderItemInterface[];
  onUpdateQuantity: (productId: number, delta: number) => void;
  onSetQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
}

const Cart = ({ cartItems, onUpdateQuantity, onSetQuantity, onRemoveItem }: CartProps) => {
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h2 className="cart-title">{ORDER_DETAILS}</h2>
      
      {cartItems.length === 0 ? (
        <p className="cart-empty">{NO_CART_ITEMS}</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.product.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.product.name}</h4>
                  <p className="cart-item-price">
                    {item.product.price.toLocaleString('vi-VN')} VND
                  </p>
                </div>
                <div className="cart-item-controls">
                  <button
                    className="btn-quantity"
                    onClick={() => onUpdateQuantity(item.product.id, -1)}
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min="1"
                    max="99"
                    value={item.quantity}
                    onChange={(e) => onSetQuantity(item.product.id, Math.max(1, Math.min(99, parseInt(e.target.value) || 1)))}
                    className="cart-item-quantity"
                  />
                  <button
                    className="btn-quantity"
                    onClick={() => onUpdateQuantity(item.product.id, 1)}
                    disabled={item.quantity >= 99}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-total">
                  {(item.product.price * item.quantity).toLocaleString('vi-VN')} VND
                </div>
                <button
                  className="btn-remove-item"
                  onClick={() => onRemoveItem(item.product.id)}
                  title="Remove from cart"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="cart-total">
              <span>Total:</span>
              <span className="cart-total-amount">
                {totalAmount.toLocaleString('vi-VN')} VND
              </span>
            </div>
            <button className="btn-checkout">
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;

