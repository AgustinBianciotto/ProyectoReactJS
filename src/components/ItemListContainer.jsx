import React from 'react';

const ItemListContainer = ({ greeting }) => {
  return (
    <main>
      <section id="item-list-container">
        <h2>{greeting}</h2>
        <p>Aquí se listarán los productos en futuras entregas.</p>
      </section>
    </main>
  );
};

export default ItemListContainer;