import React from 'react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Login from '../pages/Login';
import Menu from  '../pages/Menu';
import Detallepersonaje from '../pages/DetallePersonaje';
import ListaPersonaje from '../pages/ListaPersonajes';


function App() {
  return (
   <BrowserRouter>
   <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/menu" element={<Menu/>} />
      <Route path="/listaPersonajes" element={<ListaPersonaje />} />
      <Route path="/detallepersonaje/:id" element={<Detallepersonaje />} />
   </Routes>
   </BrowserRouter>
  );
}

export default App;
