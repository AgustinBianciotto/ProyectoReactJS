import React from 'react';

const CartWidget = () => {
  return (
    <a href="#" className="cart-widget">
      <i className="fa-solid fa-cart-shopping"></i>
      <span className="cart-count">0</span>
    </a>
  );
};

export default CartWidget;