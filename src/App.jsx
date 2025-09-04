import React from 'react';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';
import './App.css'; // Asegúrate que el nombre de tu archivo CSS es correcto

const App = () => {
  return (
    <>
      <NavBar />
      <ItemListContainer greeting="¡Bienvenidos a Convertidores SAM!" />
    </>
  );
};

export default App;