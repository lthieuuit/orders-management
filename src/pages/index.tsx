import { useMemo, useState } from 'react';
import { MAX_QUANTITY, PAGE_TITLE } from '../common';
import {
  Cart,
  CategoryFilter,
  ProductGrid,
  SearchBar
} from '../components';
import { CATEGORIES, PRODUCTS } from '../data';
import type { OrderItemInterface, ProductInterface } from '../types';

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [cartItems, setCartItems] = useState<OrderItemInterface[]>([]);

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory = 
        !selectedCategory || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  // Add product to cart
  const handleAddToCart = (product: ProductInterface) => {
    setCartItems((prevItems: OrderItemInterface[]) => {
      const existingItem = prevItems.find(    
        (item: OrderItemInterface) => item.product.id === product.id
      );
      
      if (existingItem) {
        return prevItems.map((item: OrderItemInterface) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY as number) }
            : item
        );
      }
      
      return [...prevItems, { product, quantity: 1 }];
    });
  };

  // Update cart item quantity
  const handleUpdateQuantity = (productId: number, delta: number) => {
    setCartItems((prevItems: OrderItemInterface[]) => {
      return prevItems
        .map((item: OrderItemInterface) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(1, Math.min(item.quantity + delta, MAX_QUANTITY as number)) }
            : item
        )
        .filter((item: OrderItemInterface) => item.quantity > 0);
    });
  };

  // Set cart item quantity directly
  const handleSetQuantity = (productId: number, quantity: number) => {
    setCartItems((prevItems: OrderItemInterface[]) => {
      return prevItems.map((item: OrderItemInterface) =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      );
    });
  };

  // Remove item from cart
  const handleRemoveItem = (productId: number) => {
      setCartItems((prevItems: OrderItemInterface[]) => {
      return prevItems.filter((item: OrderItemInterface) => item.product.id !== productId);
    });
  };

  return (
    <div className="home-page">
        <header className="page-header">
          <h1>{PAGE_TITLE}</h1>
      </header>

      <div className="filters-container">
        <SearchBar 
          searchTerm={searchTerm} 
          onSearchChange={setSearchTerm} 
        />
        <CategoryFilter
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>

      <div className="main-content">
        <div className="products-section">
          <ProductGrid 
            products={filteredProducts} 
            onAddToCart={handleAddToCart}
          />
        </div>
        
        <div className="cart-section">
          <Cart 
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onSetQuantity={handleSetQuantity}
            onRemoveItem={handleRemoveItem}
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;