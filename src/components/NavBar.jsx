import React from 'react';
import CartWidget from './CartWidget';
import logo from '../assets/logo-sam-optimizado.png'; // Asegúrate de que esta ruta sea correcta

const NavBar = () => {
  return (
    <nav>
      <div className="container">
        <div className="logo">
          <img src={logo} alt="SAM Convertidores" />
        </div>
        <p>Especialistas en convertidores de torque</p>
      </div>
      <ul>
        <li><a href="#servicios">Servicios</a></li>
        <li><a href="#nosotros">Nosotros</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>
      <CartWidget />
    </nav>
  );
};

export default NavBar;