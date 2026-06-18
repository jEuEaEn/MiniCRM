import React from "react";
import { Link } from "react-router-dom";

function ListaClientes({ clientes }) {

  return (
    <div>

      <h1>Lista de Clientes</h1>

      {clientes.map((cliente) => (

        <div key={cliente.id}>

          <h2>{cliente.nombre}</h2>

          <p>{cliente.correo}</p>

          <p>{cliente.ciudad}</p>

          <p>{cliente.profesion}</p>

          <Link to={`/cliente/${cliente.id}`}>
            Ver detalle
          </Link>

          <hr />

        </div>

      ))}

    </div>
  );
}

export default ListaClientes;